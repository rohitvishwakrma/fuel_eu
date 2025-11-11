import type { BankEntry } from "../domain/banking.ts"

export interface IBankingRepository {
  getRecords(shipId: string, year: number): Promise<BankEntry[]>
  getTotalBanked(shipId: string, year: number): Promise<number>
  addBankEntry(entry: BankEntry): Promise<BankEntry>
  applyBanked(shipId: string, year: number, amount: number): Promise<void>
}
