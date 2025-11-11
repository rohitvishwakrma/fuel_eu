import type { Route, RouteComparison } from "../domain/route.ts"

export interface IRouteRepository {
  getAll(): Promise<Route[]>
  getById(id: string): Promise<Route | null>
  getByRouteId(routeId: string): Promise<Route | null>
  setBaseline(id: string): Promise<Route>
  getBaseline(year: number): Promise<Route | null>
  getComparison(year: number): Promise<RouteComparison[]>
}
