import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { Pool } from "pg"

// inbound routers
import { createRoutesRouter } from "../../adapters/inbound/http/routes-controller.ts"
import { createComplianceRouter } from "../../adapters/inbound/http/compliance-controller.ts"

// outbound adapters
import { PostgresRouteRepository } from "../../adapters/outbound/postgres/route-repository.ts"
import { PostgresComplianceRepository } from "../../adapters/outbound/postgres/compliance-repository.ts"

dotenv.config()

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001

// Create a Postgres pool. If DATABASE_URL is not set, Pool will attempt defaults.
const pool = new Pool({ connectionString: process.env.DATABASE_URL })

const routeRepo = new PostgresRouteRepository(pool)
const complianceRepo = new PostgresComplianceRepository(pool)

const app = express()
app.use(cors())
app.use(express.json())

app.use("/routes", createRoutesRouter(routeRepo))
app.use("/compliance", createComplianceRouter(complianceRepo, routeRepo))

app.get("/health", (req, res) => res.json({ status: "ok" }))

app.listen(PORT, () => {
  // Try a quick, non-blocking check of the database connection
  pool
    .query("SELECT 1")
    .then(() => console.log(`Backend started on http://localhost:${PORT} — DB connected`))
    .catch((err) => console.warn(`Backend started on http://localhost:${PORT} — DB connection failed: ${err.message}`))
})

export {}
