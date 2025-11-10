export interface BankEntry {
  id: string
  shipId: string
  year: number
  amountGco2eq: number
  createdAt: Date
}

export interface BankingTransaction {
  cbBefore: number
  amountBanked: number
  cbAfter: number
}

export interface AppliedBanking {
  cbBefore: number
  applied: number
  cbAfter: number
}

export const validateBankSurplus = (cb: number): boolean => {
  return cb > 0
}

export const validateApplyBanked = (availableBanked: number, amountToApply: number): boolean => {
  return amountToApply > 0 && amountToApply <= availableBanked
}
