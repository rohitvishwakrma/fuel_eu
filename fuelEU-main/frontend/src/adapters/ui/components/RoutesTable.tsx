"use client"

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

interface RoutesTableProps {
  routes: Route[]
  onSetBaseline: (routeId: string) => void
}

export function RoutesTable({ routes, onSetBaseline }: RoutesTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Route ID</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Vessel Type</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Fuel Type</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Year</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">GHG Intensity</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Fuel Consumption</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Distance</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Total Emissions</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Actions</th>
          </tr>
        </thead>
        <tbody>
          {routes.map((route) => (
            <tr key={route.id} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="px-4 py-3 font-medium">{route.routeId}</td>
              <td className="px-4 py-3">{route.vesselType}</td>
              <td className="px-4 py-3">{route.fuelType}</td>
              <td className="px-4 py-3">{route.year}</td>
              <td className="px-4 py-3">{route.ghgIntensity.toFixed(4)} gCO₂e/MJ</td>
              <td className="px-4 py-3">{route.fuelConsumption.toFixed(2)} t</td>
              <td className="px-4 py-3">{route.distance.toFixed(2)} km</td>
              <td className="px-4 py-3">{route.totalEmissions.toFixed(2)} t</td>
              <td className="px-4 py-3">
                <button
                  onClick={() => onSetBaseline(route.id)}
                  disabled={route.isBaseline}
                  className={`px-3 py-1 rounded text-sm font-medium ${
                    route.isBaseline ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800 hover:bg-blue-200"
                  }`}
                >
                  {route.isBaseline ? "✓ Baseline" : "Set Baseline"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
