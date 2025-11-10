import type { IRouteRepository } from "../ports/route-repository"
import type { Route, RouteComparison } from "../domain/route"

export class GetRoutesUseCase {
  private routeRepository: IRouteRepository

  constructor(routeRepository: IRouteRepository) {
    this.routeRepository = routeRepository
  }

  async execute(): Promise<Route[]> {
    return this.routeRepository.getAll()
  }
}

export class SetBaselineUseCase {
  private routeRepository: IRouteRepository

  constructor(routeRepository: IRouteRepository) {
    this.routeRepository = routeRepository
  }

  async execute(routeId: string): Promise<Route> {
    return this.routeRepository.setBaseline(routeId)
  }
}

export class GetComparisonUseCase {
  private routeRepository: IRouteRepository

  constructor(routeRepository: IRouteRepository) {
    this.routeRepository = routeRepository
  }

  async execute(year: number): Promise<RouteComparison[]> {
    return this.routeRepository.getComparison(year)
  }
}
