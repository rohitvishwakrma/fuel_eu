"use client"

import { useState, useEffect } from "react"
import { RoutesTable } from "../components/RoutesTable"
import { RoutesFilters } from "../components/RoutesFilters"
import axios from "axios"

interface Route {
  id: string
  routeId: string
  vesselType: string
  fuelType: string
  year: number
  ghgIntensity: number
  fuelConsumption: number
  distance: number
  totalEmissions: number
  isBaseline: boolean
}

export function RoutesTab() {
  const [routes, setRoutes] = useState<Route[]>([])
  const [filteredRoutes, setFilteredRoutes] = useState<Route[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState({
    vesselType: "",
    fuelType: "",
    year: new Date().getFullYear(),
  })

  useEffect(() => {
    fetchRoutes()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [routes, filters])

  const fetchRoutes = async () => {
    try {
      setLoading(true)
  const response = await axios.get("/api/routes")
      setRoutes(response.data)
      setError(null)
    } catch (err) {
      setError("Failed to fetch routes")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = routes

    if (filters.vesselType) {
      filtered = filtered.filter((r) => r.vesselType === filters.vesselType)
    }

    if (filters.fuelType) {
      filtered = filtered.filter((r) => r.fuelType === filters.fuelType)
    }

    if (filters.year) {
      filtered = filtered.filter((r) => r.year === filters.year)
    }

    setFilteredRoutes(filtered)
  }

  const handleSetBaseline = async (routeId: string) => {
    try {
  await axios.post(`/api/routes/${routeId}/baseline`)
      await fetchRoutes()
    } catch (err) {
      setError("Failed to set baseline")
      console.error(err)
    }
  }

  return (
    <div className="space-y-6">
      <RoutesFilters filters={filters} setFilters={setFilters} routes={routes} />

      {error && <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">{error}</div>}

      {loading ? (
        <div className="text-center py-8">Loading routes...</div>
      ) : (
        <RoutesTable routes={filteredRoutes} onSetBaseline={handleSetBaseline} />
      )}
    </div>
  )
}
