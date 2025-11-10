export interface Route {
  id: string
  routeId: string
  vesselType: string
  fuelType: string
  year: number
  ghgIntensity: number
  fuelConsumption: number
  distance: number
  totalEmissions: number
  isBaseline: boolean
  createdAt: Date
}

export interface RouteComparison {
  baseline: Route
  comparison: Route
  percentDiff: number
  compliant: boolean
}

export const TARGET_INTENSITY = 89.3368
export const ENERGY_CONVERSION = 41000 // MJ/t
