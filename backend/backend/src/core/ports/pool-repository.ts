import type { Pool } from "../domain/pooling.ts"

export interface IPoolRepository {
  create(pool: Pool): Promise<Pool>
  getById(id: string): Promise<Pool | null>
  getByYear(year: number): Promise<Pool[]>
}
