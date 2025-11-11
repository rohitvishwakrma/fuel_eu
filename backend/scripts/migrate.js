import fs from "fs"
import path from "path"
import pg from "pg"
import dotenv from "dotenv"

dotenv.config()

const { Pool } = pg

// Prefer DATABASE_URL from env; otherwise fall back to explicit values (keeps compatibility)
let pool
if (process.env.DATABASE_URL) {
  pool = new Pool({ connectionString: process.env.DATABASE_URL })
} else {
  pool = new Pool({
    user: process.env.PGUSER || 'postgres',
    host: process.env.PGHOST || 'localhost',
    database: process.env.PGDATABASE || 'fuelEU',
    password: process.env.PGPASSWORD || 'Vish020899',
    port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
  })
}

async function migrate() {
  try {
    console.log("Running migrations...")
    const schema = fs.readFileSync(path.join(process.cwd(), "", "schema.sql"), "utf-8")
    await pool.query(schema)
    console.log("Migrations completed successfully")
  } catch (error) {
    console.error("Migration error:", error)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

migrate()
