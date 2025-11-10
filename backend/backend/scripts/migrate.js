import fs from "fs"
import path from "path"
import pg from "pg"
import dotenv from "dotenv"

dotenv.config()

const { Pool } = pg
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'fuelEU',
  password: '12345',
  port: 5432,
});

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
