import type { Pool } from "pg"
import { type Route, type RouteComparison, TARGET_INTENSITY } from "../../../core/domain/route.ts"
import type { IRouteRepository } from "../../../core/ports/route-repository.ts"

export class PostgresRouteRepository implements IRouteRepository {
  private pool: Pool;
  constructor( pool: Pool) {
    this.pool = pool
  }

  async getAll(): Promise<Route[]> {
    const result = await this.pool.query(
      `SELECT id, route_id as "routeId", vessel_type as "vesselType", 
              fuel_type as "fuelType", year, ghg_intensity as "ghgIntensity",
              fuel_consumption as "fuelConsumption", distance, total_emissions as "totalEmissions",
              is_baseline as "isBaseline", created_at as "createdAt"
       FROM routes ORDER BY created_at DESC`,
    )
    return result.rows.map((r: any) => ({
      ...r,
      ghgIntensity: r.ghgIntensity != null ? Number(r.ghgIntensity) : r.ghgIntensity,
      fuelConsumption: r.fuelConsumption != null ? Number(r.fuelConsumption) : r.fuelConsumption,
      distance: r.distance != null ? Number(r.distance) : r.distance,
      totalEmissions: r.totalEmissions != null ? Number(r.totalEmissions) : r.totalEmissions,
      createdAt: r.createdAt ? new Date(r.createdAt) : r.createdAt,
    }))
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
    const r = result.rows[0]
    if (!r) return null
    return {
      ...r,
      ghgIntensity: r.ghgIntensity != null ? Number(r.ghgIntensity) : r.ghgIntensity,
      fuelConsumption: r.fuelConsumption != null ? Number(r.fuelConsumption) : r.fuelConsumption,
      distance: r.distance != null ? Number(r.distance) : r.distance,
      totalEmissions: r.totalEmissions != null ? Number(r.totalEmissions) : r.totalEmissions,
      createdAt: r.createdAt ? new Date(r.createdAt) : r.createdAt,
    }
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
    const r = result.rows[0]
    if (!r) return null
    return {
      ...r,
      ghgIntensity: r.ghgIntensity != null ? Number(r.ghgIntensity) : r.ghgIntensity,
      fuelConsumption: r.fuelConsumption != null ? Number(r.fuelConsumption) : r.fuelConsumption,
      distance: r.distance != null ? Number(r.distance) : r.distance,
      totalEmissions: r.totalEmissions != null ? Number(r.totalEmissions) : r.totalEmissions,
      createdAt: r.createdAt ? new Date(r.createdAt) : r.createdAt,
    }
  }

  async setBaseline(id: string): Promise<Route> {
    await this.pool.query("UPDATE routes SET is_baseline = false")
    const result = await this.pool.query(
      `UPDATE routes SET is_baseline = true WHERE id = $1 RETURNING
        id, route_id as "routeId", vessel_type as "vesselType",
        fuel_type as "fuelType", year, ghg_intensity as "ghgIntensity",
        fuel_consumption as "fuelConsumption", distance, total_emissions as "totalEmissions",
        is_baseline as "isBaseline", created_at as "createdAt"
      `,
      [id],
    )
    const r = result.rows[0]
    return {
      ...r,
      ghgIntensity: r.ghgIntensity != null ? Number(r.ghgIntensity) : r.ghgIntensity,
      fuelConsumption: r.fuelConsumption != null ? Number(r.fuelConsumption) : r.fuelConsumption,
      distance: r.distance != null ? Number(r.distance) : r.distance,
      totalEmissions: r.totalEmissions != null ? Number(r.totalEmissions) : r.totalEmissions,
      createdAt: r.createdAt ? new Date(r.createdAt) : r.createdAt,
    }
  }

  async getBaseline(year: number): Promise<Route | null> {
    const result = await this.pool.query(
      `SELECT id, route_id as "routeId", vessel_type as "vesselType",
              fuel_type as "fuelType", year, ghg_intensity as "ghgIntensity",
              fuel_consumption as "fuelConsumption", distance, total_emissions as "totalEmissions",
              is_baseline as "isBaseline", created_at as "createdAt"
       FROM routes WHERE is_baseline = true AND year = $1`,
      [year],
    )
    const r = result.rows[0]
    if (!r) return null
    return {
      ...r,
      ghgIntensity: r.ghgIntensity != null ? Number(r.ghgIntensity) : r.ghgIntensity,
      fuelConsumption: r.fuelConsumption != null ? Number(r.fuelConsumption) : r.fuelConsumption,
      distance: r.distance != null ? Number(r.distance) : r.distance,
      totalEmissions: r.totalEmissions != null ? Number(r.totalEmissions) : r.totalEmissions,
      createdAt: r.createdAt ? new Date(r.createdAt) : r.createdAt,
    }
  }

  async getComparison(year: number): Promise<RouteComparison[]> {
    const baseline = await this.getBaseline(year)
    if (!baseline) throw new Error("No baseline set")

    const allRoutes = await this.pool.query(
      `SELECT id, route_id as "routeId", vessel_type as "vesselType",
              fuel_type as "fuelType", year, ghg_intensity as "ghgIntensity",
              fuel_consumption as "fuelConsumption", distance, total_emissions as "totalEmissions",
              is_baseline as "isBaseline", created_at as "createdAt"
       FROM routes WHERE year = $1 AND is_baseline = false`,
      [year],
    )
    return allRoutes.rows.map((route: any) => {
      const r = {
        ...route,
        ghgIntensity: route.ghgIntensity != null ? Number(route.ghgIntensity) : route.ghgIntensity,
        fuelConsumption: route.fuelConsumption != null ? Number(route.fuelConsumption) : route.fuelConsumption,
        distance: route.distance != null ? Number(route.distance) : route.distance,
        totalEmissions: route.totalEmissions != null ? Number(route.totalEmissions) : route.totalEmissions,
        createdAt: route.createdAt ? new Date(route.createdAt) : route.createdAt,
      }
      const percentDiff = (r.ghgIntensity / baseline.ghgIntensity - 1) * 100
      return {
        baseline,
        comparison: r,
        percentDiff,
        compliant: r.ghgIntensity <= TARGET_INTENSITY,
      }
    })
  }
}
