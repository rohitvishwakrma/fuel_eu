import express from "express"
import cors from "cors"
import { Pool } from "pg"
import { createRoutesRouter } from "@adapters/inbound/http/routes-controller.ts"
import { createComplianceRouter } from "@adapters/inbound/http/compliance-controller.ts"
import { PostgresRouteRepository } from "@adapters/outbound/postgres/route-repository.ts"
import { PostgresComplianceRepository } from "@adapters/outbound/postgres/compliance-repository.ts"

const app = express()
const port = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err)
})

const routeRepository = new PostgresRouteRepository(pool)
const complianceRepository = new PostgresComplianceRepository(pool)

app.use("/routes", createRoutesRouter(routeRepository))
app.use("/compliance", createComplianceRouter(complianceRepository, routeRepository))

app.get("/health", (req, res) => {
  res.json({ status: "ok" })
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})

process.on("SIGTERM", async () => {
  await pool.end()
  process.exit(0)
})
