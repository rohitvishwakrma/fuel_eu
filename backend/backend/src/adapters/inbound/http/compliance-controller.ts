import { Router, type Request, type Response } from "express"
import type { IComplianceRepository } from "../../../core/ports/compliance-repository.ts"
import type { IRouteRepository } from "../../../core/ports/route-repository.ts"
import { ComputeCBUseCase } from "../../../core/application/compliance-use-case.ts"

export const createComplianceRouter = (
  complianceRepository: IComplianceRepository,
  routeRepository: IRouteRepository,
) => {
  const router = Router()

  router.get("/cb", async (req: Request, res: Response) => {
    try {
      const shipId = req.query.shipId as string
      const year = req.query.year ? Number.parseInt(req.query.year as string) : new Date().getFullYear()

      const useCase = new ComputeCBUseCase(complianceRepository, routeRepository)
      const balance = await useCase.execute(shipId, year)
      res.json(balance)
    } catch (error) {
      res.status(500).json({ error: (error as Error).message })
    }
  })

  router.get("/adjusted-cb", async (req: Request, res: Response) => {
    try {
      const shipId = req.query.shipId as string
      const year = req.query.year ? Number.parseInt(req.query.year as string) : new Date().getFullYear()

      const adjusted = await complianceRepository.getAdjustedBalance(shipId, year)
      res.json(adjusted)
    } catch (error) {
      res.status(500).json({ error: (error as Error).message })
    }
  })

  return router
}
