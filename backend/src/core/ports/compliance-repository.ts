import type { ComplianceBalance, AdjustedCompliance } from "../domain/compliance.ts"

export interface IComplianceRepository {
  getBalance(shipId: string, year: number): Promise<ComplianceBalance | null>
  saveBalance(balance: ComplianceBalance): Promise<ComplianceBalance>
  getAdjustedBalance(shipId: string, year: number): Promise<AdjustedCompliance | null>
}
