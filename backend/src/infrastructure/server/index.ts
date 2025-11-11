import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import fs from "fs"
import path from "path"
import { Pool } from "pg"

// inbound routers
import { createRoutesRouter } from "../../adapters/inbound/http/routes-controller.ts"
import { createComplianceRouter } from "../../adapters/inbound/http/compliance-controller.ts"

// outbound adapters
import { PostgresRouteRepository } from "../../adapters/outbound/postgres/route-repository.ts"
import { PostgresComplianceRepository } from "../../adapters/outbound/postgres/compliance-repository.ts"

// Load .env (if present)
dotenv.config()

// If dotenv didn't populate DATABASE_URL (some shells / editors may start node with a different CWD),
// try reading backend/.env explicitly and set process.env.DATABASE_URL.
try {
  if (!process.env.DATABASE_URL) {
    const envPath = path.join(process.cwd(), ".env")
    if (fs.existsSync(envPath)) {
      const raw = fs.readFileSync(envPath, "utf8")
      const m = raw.match(/DATABASE_URL\s*=\s*(.+)/)
      if (m) {
        process.env.DATABASE_URL = m[1].trim().replace(/^"|"$/g, "")
        console.log("Loaded DATABASE_URL from .env")
      }
    }
  }
} catch (err) {
  console.warn("Failed to read .env fallback:", err instanceof Error ? err.message : err)
}

const PORT = process.env.PORT ? Number(process.env.PORT) : 5000

// Build a pool config robustly. Prefer DATABASE_URL; parse it and coerce password to string to avoid
// "client password must be a string" SCRAM errors. Fall back to PG_* env vars or sensible defaults.
let poolConfig: any
if (process.env.DATABASE_URL) {
  // Robust handling for DATABASE_URL that may contain unencoded special
  // characters in the password (e.g. a literal '@'). We prefer to construct
  // an explicit config object (host/user/password/database) by extracting
  // the credentials using the last '@' as the separator between credentials
  // and the host portion. This preserves any '@' characters contained in
  // the password itself.
  const raw = process.env.DATABASE_URL
  try {
    const at = raw.lastIndexOf("@");
    const schemeIdx = raw.indexOf("://")
    if (at > -1 && schemeIdx > -1) {
      const authPart = raw.substring(schemeIdx + 3, at) // user:password (password may contain ':' or '@')
      const [user, ...passParts] = authPart.split(":")
      const passwordRaw = passParts.join(":")
      // decode percent-encoding if present
      const password = passwordRaw ? decodeURIComponent(passwordRaw) : undefined

      // Parse the host/port/database part by prefixing a dummy scheme so URL works
      const hostPart = raw.substring(at + 1)
      const hostUrl = new URL("postgresql://" + hostPart)

      poolConfig = {
        host: hostUrl.hostname || undefined,
        port: hostUrl.port ? Number(hostUrl.port) : undefined,
        user: user || undefined,
        password: password || undefined,
        database: hostUrl.pathname ? hostUrl.pathname.replace(/^\//, "") : undefined,
      }
      if (hostUrl.searchParams.get("sslmode") === "require") {
        poolConfig.ssl = { rejectUnauthorized: false }
      }
    } else {
      // Fallback to passing raw connection string to pg
      poolConfig = { connectionString: raw }
    }
  } catch (err) {
    // If anything goes wrong, fallback to passing the raw connection string
    poolConfig = { connectionString: process.env.DATABASE_URL }
  }
} else {
  // Use explicit PG_* env vars if set, otherwise fallback to a default local DB used by migrations
  poolConfig = {
    user: process.env.PGUSER || "postgres",
    password: process.env.PGPASSWORD || "Vish020899@",
    host: process.env.PGHOST || "localhost",
    port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
    database: process.env.PGDATABASE || "fuelEU",
  }
}

async function startServer() {
  let pool = new Pool(poolConfig)

  async function tryQuery(p: any) {
    try {
      await p.query("SELECT 1")
      return true
    } catch (err: any) {
      return err && err.message ? err.message : String(err)
    }
  }

  // First attempt: try the built pool. If it fails with an auth error, try
  // a couple of common fallbacks (e.g. password with an appended '@') so
  // local dev passwords that end with '@' don't silently lose the trailing
  // character when parsed from a connection string.
  let q = await tryQuery(pool)
  if (q !== true && typeof q === 'string' && q.toLowerCase().includes('password authentication failed')) {
    console.warn('Initial DB connection failed with auth error; attempting fallbacks')
    // generate candidate pool configs
    const candidates: any[] = []
    if (poolConfig.password != null) {
      candidates.push({ ...poolConfig, password: String(poolConfig.password) + '@' })
      // also try original password again as a string coercion
      candidates.push({ ...poolConfig, password: String(poolConfig.password) })
    }
    if (poolConfig.connectionString) {
      // try connectionString as a fallback as-is
      candidates.push({ connectionString: poolConfig.connectionString })
    }

    for (const c of candidates) {
      try {
        const p2 = new Pool(c)
        const ok = await tryQuery(p2)
        if (ok === true) {
          console.log('DB fallback connection successful')
          try { await pool.end() } catch (_) {}
          pool = p2
          break
        } else {
          try { await p2.end() } catch (_) {}
        }
      } catch (err) {
        // ignore and continue
      }
    }
  }

  const routeRepo = new PostgresRouteRepository(pool)
  const complianceRepo = new PostgresComplianceRepository(pool)

  const app = express()
  app.use(cors())
  app.use(express.json())

  app.use("/routes", createRoutesRouter(routeRepo))
  app.use("/compliance", createComplianceRouter(complianceRepo, routeRepo))

  app.get("/health", (req, res) => res.json({ status: "ok" }))

  app.listen(PORT, () => {
    // Final, non-blocking check of the database connection (report only)
    pool
      .query("SELECT 1")
      .then(() => console.log(`Backend started on http://localhost:${PORT} — DB connected`))
      .catch((err: any) => console.warn(`Backend started on http://localhost:${PORT} — DB connection failed: ${err.message}`))
  })
}

startServer()

export {}
