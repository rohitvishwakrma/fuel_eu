export interface PoolMember {
  shipId: string
  cbBefore: number
  cbAfter: number
}

export interface Pool {
  id: string
  year: number
  members: PoolMember[]
  createdAt: Date
}

export const validatePoolCreation = (members: PoolMember[]): boolean => {
  const totalCb = members.reduce((sum, m) => sum + m.cbBefore, 0)
  return totalCb >= 0
}

export const allocateCBToPool = (members: PoolMember[]): PoolMember[] => {
  if (!validatePoolCreation(members)) {
    return members
  }

  const sorted = [...members].sort((a, b) => b.cbBefore - a.cbBefore)
  const allocated: PoolMember[] = sorted.map((m) => ({ ...m, cbAfter: m.cbBefore }))

  const deficits = allocated.filter((m) => m.cbBefore < 0)
  const surpluses = allocated.filter((m) => m.cbBefore >= 0)

  for (const deficit of deficits) {
    let needed = Math.abs(deficit.cbBefore)

    for (const surplus of surpluses) {
      if (needed <= 0) break

      const available = surplus.cbAfter - surplus.cbBefore
      const transfer = Math.min(needed, available)

      surplus.cbAfter -= transfer
      deficit.cbAfter += transfer
      needed -= transfer
    }
  }

  return allocated
}
