import type { Pool } from "pg"
import { type Route, type RouteComparison, TARGET_INTENSITY } from "@core/domain/route.ts"
import type { IRouteRepository } from "@core/ports/route-repository.ts"

export class PostgresRouteRepository implements IRouteRepository {
  constructor(private pool: Pool) {}

  async getAll(): Promise<Route[]> {
    try {
      const result = await this.pool.query(
        `SELECT id, route_id as "routeId", vessel_type as "vesselType", 
              fuel_type as "fuelType", year, ghg_intensity as "ghgIntensity",
              fuel_consumption as "fuelConsumption", distance, total_emissions as "totalEmissions",
              is_baseline as "isBaseline", created_at as "createdAt"
       FROM routes ORDER BY created_at DESC`,
      )
      return result.rows
    } catch (err) {
      console.error('PostgresRouteRepository.getAll error:', err)
      // In development, return empty array instead of crashing the server so the UI can still load.
      return []
    }
  }

  async getById(id: string): Promise<Route | null> {
    const result = await this.pool.query(
      `SELECT id, route_id as "routeId", vessel_type as "vesselType", 
              fuel_type as "fuelType", year, ghg_intensity as "ghgIntensity",
              fuel_consumption as "fuelConsumption", distance, total_emissions as "totalEmissions",
              is_baseline as "isBaseline", created_at as "createdAt"
       FROM routes WHERE id = $1`,
      [id],
    )
    return result.rows[0] || null
  }

  async getByRouteId(routeId: string): Promise<Route | null> {
    const result = await this.pool.query(
      `SELECT id, route_id as "routeId", vessel_type as "vesselType", 
              fuel_type as "fuelType", year, ghg_intensity as "ghgIntensity",
              fuel_consumption as "fuelConsumption", distance, total_emissions as "totalEmissions",
              is_baseline as "isBaseline", created_at as "createdAt"
       FROM routes WHERE route_id = $1`,
      [routeId],
    )
    return result.rows[0] || null
  }

  async setBaseline(id: string): Promise<Route> {
    await this.pool.query("UPDATE routes SET is_baseline = false")
    const result = await this.pool.query(`UPDATE routes SET is_baseline = true WHERE id = $1 RETURNING *`, [id])
    return result.rows[0]
  }

  async getBaseline(year: number): Promise<Route | null> {
    const result = await this.pool.query(`SELECT * FROM routes WHERE is_baseline = true AND year = $1`, [year])
    return result.rows[0] || null
  }

  async getComparison(year: number): Promise<RouteComparison[]> {
    const baseline = await this.getBaseline(year)
    if (!baseline) throw new Error("No baseline set")

    const allRoutes = await this.pool.query(`SELECT * FROM routes WHERE year = $1 AND is_baseline = false`, [year])

    return allRoutes.rows.map((route) => {
      const percentDiff = (route.ghg_intensity / baseline.ghgIntensity - 1) * 100
      return {
        baseline,
        comparison: route,
        percentDiff,
        compliant: route.ghg_intensity <= TARGET_INTENSITY,
      }
    })
  }
}
