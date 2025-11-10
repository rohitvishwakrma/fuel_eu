import type { IComplianceRepository } from "../ports/compliance-repository.ts"
import type { IRouteRepository } from "../ports/route-repository.ts"
import { computeComplianceBalance, type ComplianceBalance } from "../domain/compliance.ts"
import { ENERGY_CONVERSION, TARGET_INTENSITY } from "../domain/route.ts"

export class ComputeCBUseCase {
  private complianceRepository: IComplianceRepository
  private routeRepository: IRouteRepository

  constructor(
    complianceRepository: IComplianceRepository,
    routeRepository: IRouteRepository,
  ) {
    this.complianceRepository = complianceRepository
    this.routeRepository = routeRepository
  }

  async execute(shipId: string, year: number): Promise<ComplianceBalance> {
    const route = await this.routeRepository.getByRouteId(shipId)
    if (!route) throw new Error("Route not found")

    const cb = computeComplianceBalance(route.ghgIntensity, route.fuelConsumption, TARGET_INTENSITY, ENERGY_CONVERSION)

    const balance: ComplianceBalance = {
      id: crypto.randomUUID(),
      shipId,
      year,
      cbGco2eq: cb,
      createdAt: new Date(),
    }

    return this.complianceRepository.saveBalance(balance)
  }
}
