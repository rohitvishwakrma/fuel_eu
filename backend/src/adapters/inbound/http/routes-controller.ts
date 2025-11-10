import { Router, type Request, type Response } from "express"
import type { IRouteRepository } from "@core/ports/route-repository.ts"
import { GetRoutesUseCase, SetBaselineUseCase, GetComparisonUseCase } from "@core/application/route-use-case.ts"

export const createRoutesRouter = (routeRepository: IRouteRepository) => {
  const router = Router()

  router.get("/", async (req: Request, res: Response) => {
    try {
      const useCase = new GetRoutesUseCase(routeRepository)
      const routes = await useCase.execute()
      res.json(routes)
    } catch (error) {
      console.error('Error in GET /routes:', error)
      // Return an empty array so the frontend can still render and handle the lack of data.
      res.json([])
    }
  })

  router.post("/:id/baseline", async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const useCase = new SetBaselineUseCase(routeRepository)
      const route = await useCase.execute(id)
      res.json(route)
    } catch (error) {
      console.error(`Error in POST /routes/${req.params.id}/baseline:`, error)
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
      console.error('Error in GET /routes/comparison:', error)
      res.status(500).json({ error: (error as Error).message })
    }
  })

  return router
}
