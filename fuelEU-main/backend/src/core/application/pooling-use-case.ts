import type { IPoolRepository } from "../ports/pool-repository.ts"
import type { IComplianceRepository } from "../ports/compliance-repository.ts"
import { type Pool, type PoolMember, validatePoolCreation, allocateCBToPool } from "../domain/pooling.ts"

export class CreatePoolUseCase {
  constructor(
    private poolRepository: IPoolRepository,
    private complianceRepository: IComplianceRepository,
  ) {}

  async execute(shipIds: string[], year: number): Promise<Pool> {
    const members: PoolMember[] = []

    for (const shipId of shipIds) {
      const adjusted = await this.complianceRepository.getAdjustedBalance(shipId, year)
      if (!adjusted) throw new Error(`No compliance data for ship ${shipId}`)

      members.push({
        shipId,
        cbBefore: adjusted.cbBefore,
        cbAfter: adjusted.cbBefore,
      })
    }

    if (!validatePoolCreation(members)) {
      throw new Error("Pool total CB must be >= 0")
    }

    const allocated = allocateCBToPool(members)

    const pool: Pool = {
      id: crypto.randomUUID(),
      year,
      members: allocated,
      createdAt: new Date(),
    }

    return this.poolRepository.create(pool)
  }
}
