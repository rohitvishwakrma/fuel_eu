import fs from "fs"
import path from "path"
import pg from "pg"
import dotenv from "dotenv"

dotenv.config()

const { Pool } = pg
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

async function migrate() {
  try {
    console.log("Running migrations...")
    const schema = fs.readFileSync(path.join(process.cwd(), "scripts", "schema.sql"), "utf-8")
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
