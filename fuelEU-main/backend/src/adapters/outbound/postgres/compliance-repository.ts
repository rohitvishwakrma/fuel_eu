import type { Pool } from "pg"
import type { ComplianceBalance, AdjustedCompliance } from "../../../core/domain/compliance.ts"
import type { IComplianceRepository } from "../../../core/ports/compliance-repository.ts"

export class PostgresComplianceRepository implements IComplianceRepository {
  private pool: Pool

  constructor(pool: Pool) {
    this.pool = pool
  }

  async getBalance(shipId: string, year: number): Promise<ComplianceBalance | null> {
    const result = await this.pool.query(
      `SELECT id, ship_id as "shipId", year, cb_gco2eq as "cbGco2eq", created_at as "createdAt"
       FROM ship_compliance WHERE ship_id = $1 AND year = $2 ORDER BY created_at DESC LIMIT 1`,
      [shipId, year],
    )
    return result.rows[0] || null
  }

  async saveBalance(balance: ComplianceBalance): Promise<ComplianceBalance> {
    const result = await this.pool.query(
      `INSERT INTO ship_compliance (id, ship_id, year, cb_gco2eq, created_at)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [balance.id, balance.shipId, balance.year, balance.cbGco2eq, balance.createdAt],
    )
    return result.rows[0]
  }

  async getAdjustedBalance(shipId: string, year: number): Promise<AdjustedCompliance | null> {
    const result = await this.pool.query(
      `SELECT ship_id as "shipId", cb_gco2eq as "cbBefore", year
       FROM ship_compliance WHERE ship_id = $1 AND year = $2
       ORDER BY created_at DESC LIMIT 1`,
      [shipId, year],
    )

    if (!result.rows[0]) return null

    const row = result.rows[0]
    return {
      shipId: row.shipId,
      cbBefore: row.cbBefore,
      cbAfter: row.cbBefore,
      year,
    }
  }
}
