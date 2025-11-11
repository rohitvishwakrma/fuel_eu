"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface RouteComparison {
  baseline: any
  comparison: any
  percentDiff: number
  compliant: boolean
}

export function CompareTab() {
  const [comparisons, setComparisons] = useState<RouteComparison[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [year, setYear] = useState(new Date().getFullYear())

  useEffect(() => {
    fetchComparison()
  }, [year])

  const fetchComparison = async () => {
    try {
      setLoading(true)
  const response = await axios.get(`/api/routes/comparison?year=${year}`)
      setComparisons(response.data)
      setError(null)
    } catch (err) {
      setError("Failed to fetch comparison data")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const chartData = comparisons.map((c) => ({
    name: c.comparison.routeId,
    baseline: c.baseline.ghgIntensity,
    comparison: c.comparison.ghgIntensity,
    target: 89.3368,
  }))

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(Number.parseInt(e.target.value))}
          className="px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      {error && <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">{error}</div>}

      {loading ? (
        <div className="text-center py-8">Loading comparison data...</div>
      ) : (
        <>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="baseline" stroke="#0066cc" />
                <Line type="monotone" dataKey="comparison" stroke="#00cc99" />
                <Line type="monotone" dataKey="target" stroke="#cc0000" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Route ID</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">GHG Intensity</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">% Difference</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Compliance Status</th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((c, idx) => (
                  <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3">{c.comparison.routeId}</td>
                    <td className="px-4 py-3">{c.comparison.ghgIntensity.toFixed(4)} gCO₂e/MJ</td>
                    <td className="px-4 py-3">{c.percentDiff.toFixed(2)}%</td>
                    <td className="px-4 py-3">
                      {c.compliant ? (
                        <span className="text-green-600">✓ Compliant</span>
                      ) : (
                        <span className="text-red-600">✗ Non-compliant</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
