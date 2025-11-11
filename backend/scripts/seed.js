import pg from "pg"
import dotenv from "dotenv"

dotenv.config()

const { Pool } = pg
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const SEED_DATA = [
  {
    routeId: "R001",
    vesselType: "Container",
    fuelType: "HFO",
    year: 2024,
    ghgIntensity: 91.0,
    fuelConsumption: 5000,
    distance: 12000,
    totalEmissions: 4500,
  },
  {
    routeId: "R002",
    vesselType: "BulkCarrier",
    fuelType: "LNG",
    year: 2024,
    ghgIntensity: 88.0,
    fuelConsumption: 4800,
    distance: 11500,
    totalEmissions: 4200,
  },
  {
    routeId: "R003",
    vesselType: "Tanker",
    fuelType: "MGO",
    year: 2024,
    ghgIntensity: 93.5,
    fuelConsumption: 5100,
    distance: 12500,
    totalEmissions: 4700,
  },
  {
    routeId: "R004",
    vesselType: "RoRo",
    fuelType: "HFO",
    year: 2025,
    ghgIntensity: 89.2,
    fuelConsumption: 4900,
    distance: 11800,
    totalEmissions: 4300,
  },
  {
    routeId: "R005",
    vesselType: "Container",
    fuelType: "LNG",
    year: 2025,
    ghgIntensity: 90.5,
    fuelConsumption: 4950,
    distance: 11900,
    totalEmissions: 4400,
  },
]

async function seed() {
  try {
    console.log("Starting seed...")

    for (const route of SEED_DATA) {
      // Use adjusted ghg intensity for LNG where intended and provide exactly
      // 9 parameters to match the 9 placeholders in the VALUES clause.
      const adjustedGhg = route.fuelType === "LNG" ? route.ghgIntensity - 2 : route.ghgIntensity
      await pool.query(
        `INSERT INTO routes (route_id, vessel_type, fuel_type, year, ghg_intensity, fuel_consumption, distance, total_emissions, is_baseline)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (route_id) DO NOTHING`,
        [
          route.routeId,
          route.vesselType,
          route.fuelType,
          route.year,
          adjustedGhg,
          route.fuelConsumption,
          route.distance,
          route.totalEmissions,
          route.routeId === "R001",
        ],
      )
    }

    console.log("Seed completed successfully")
  } catch (error) {
    console.error("Seed error:", error)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

seed()
