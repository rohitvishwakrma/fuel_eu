"use client"

interface RoutesFiltersProps {
  filters: {
    vesselType: string
    fuelType: string
    year: number
  }
  setFilters: (filters: any) => void
  routes: any[]
}

export function RoutesFilters({ filters, setFilters, routes }: RoutesFiltersProps) {
  // Defensive: ensure `routes` is an array (backend may return empty or unexpected data during errors)
  const safeRoutes = Array.isArray(routes) ? routes : []
  const uniqueVesselTypes = [...new Set(safeRoutes.map((r) => r.vesselType))]
  const uniqueFuelTypes = [...new Set(safeRoutes.map((r) => r.fuelType))]
  const uniqueYears = [...new Set(safeRoutes.map((r) => r.year))].sort().reverse()

  return (
    <div className="grid grid-cols-3 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Vessel Type</label>
        <select
          value={filters.vesselType}
          onChange={(e) => setFilters({ ...filters, vesselType: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
        >
          <option value="">All Vessel Types</option>
          {uniqueVesselTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Fuel Type</label>
        <select
          value={filters.fuelType}
          onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
        >
          <option value="">All Fuel Types</option>
          {uniqueFuelTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
        <select
          value={filters.year}
          onChange={(e) => setFilters({ ...filters, year: Number.parseInt(e.target.value) })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
        >
          {uniqueYears.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
