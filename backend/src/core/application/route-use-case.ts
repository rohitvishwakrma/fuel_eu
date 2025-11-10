import type { IRouteRepository } from "../ports/route-repository.ts"
import type { Route, RouteComparison } from "../domain/route.ts"

export class GetRoutesUseCase {
  constructor(private routeRepository: IRouteRepository) {}

  async execute(): Promise<Route[]> {
    return this.routeRepository.getAll()
  }
}

export class SetBaselineUseCase {
  constructor(private routeRepository: IRouteRepository) {}

  async execute(routeId: string): Promise<Route> {
    return this.routeRepository.setBaseline(routeId)
  }
}

export class GetComparisonUseCase {
  constructor(private routeRepository: IRouteRepository) {}

  async execute(year: number): Promise<RouteComparison[]> {
    return this.routeRepository.getComparison(year)
  }
}
