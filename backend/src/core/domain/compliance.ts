export interface ComplianceBalance {
  id: string
  shipId: string
  year: number
  cbGco2eq: number
  createdAt: Date
}

export interface AdjustedCompliance {
  shipId: string
  cbBefore: number
  cbAfter: number
  year: number
}

export const computeComplianceBalance = (
  ghgIntensity: number,
  fuelConsumption: number,
  targetIntensity: number,
  energyConversion: number,
): number => {
  const energyInScope = fuelConsumption * energyConversion
  return (targetIntensity - ghgIntensity) * energyInScope
}
