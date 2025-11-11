import type { IBankingRepository } from "../ports/banking-repository.ts"
import type { IComplianceRepository } from "../ports/compliance-repository.ts"
import { validateBankSurplus, validateApplyBanked, type BankEntry } from "../domain/banking.ts"

export class BankSurplusUseCase {
  constructor(
    private bankingRepository: IBankingRepository,
    private complianceRepository: IComplianceRepository,
  ) {}

  async execute(shipId: string, year: number): Promise<BankEntry> {
    const balance = await this.complianceRepository.getBalance(shipId, year)
    if (!balance) throw new Error("No compliance balance found")

    if (!validateBankSurplus(balance.cbGco2eq)) {
      throw new Error("CB must be positive to bank surplus")
    }

    const entry: BankEntry = {
      id: crypto.randomUUID(),
      shipId,
      year,
      amountGco2eq: balance.cbGco2eq,
      createdAt: new Date(),
    }

    return this.bankingRepository.addBankEntry(entry)
  }
}

export class ApplyBankedUseCase {
  constructor(
    private bankingRepository: IBankingRepository,
    private complianceRepository: IComplianceRepository,
  ) {}

  async execute(shipId: string, year: number, amount: number): Promise<void> {
    const totalBanked = await this.bankingRepository.getTotalBanked(shipId, year)

    if (!validateApplyBanked(totalBanked, amount)) {
      throw new Error("Invalid amount to apply from banked surplus")
    }

    await this.bankingRepository.applyBanked(shipId, year, amount)
  }
}
