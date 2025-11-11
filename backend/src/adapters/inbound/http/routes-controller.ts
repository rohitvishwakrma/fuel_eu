import { Router, type Request, type Response } from "express"
// add explicit .ts extensions on local imports
import type { IRouteRepository } from "../../../core/ports/route-repository.ts"
import { GetRoutesUseCase, SetBaselineUseCase, GetComparisonUseCase } from "../../../core/application/route-use-case.ts"

export const createRoutesRouter = (routeRepository: IRouteRepository) => {
  const router = Router()

  router.get("/", async (req: Request, res: Response) => {
    try {
      const useCase = new GetRoutesUseCase(routeRepository)
      const routes = await useCase.execute()
      res.json(routes)
    } catch (error) {
      res.status(500).json({ error: (error as Error).message })
    }
  })

  router.post("/:id/baseline", async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const useCase = new SetBaselineUseCase(routeRepository)
      const route = await useCase.execute(id)
      res.json(route)
    } catch (error) {
      res.status(500).json({ error: (error as Error).message })
    }
  })

  router.get("/comparison", async (req: Request, res: Response) => {
    try {
      const year = req.query.year ? Number.parseInt(req.query.year as string) : new Date().getFullYear()
      const useCase = new GetComparisonUseCase(routeRepository)
      const comparisons = await useCase.execute(year)
      res.json(comparisons)
    } catch (error) {
      res.status(500).json({ error: (error as Error).message })
    }
  })

  return router
}
