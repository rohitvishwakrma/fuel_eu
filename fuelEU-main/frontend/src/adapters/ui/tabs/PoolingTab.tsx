"use client"

import { useState, useEffect } from "react"
import axios from "axios"

interface PoolMember {
  shipId: string
  cbBefore: number
  cbAfter: number
}

export function PoolingTab() {
  const [members, setMembers] = useState<PoolMember[]>([])
  const [selectedShips, setSelectedShips] = useState<string[]>(["R001", "R002"])
  const [allRoutes, setAllRoutes] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [year, setYear] = useState(new Date().getFullYear())

  useEffect(() => {
    fetchAllRoutes()
  }, [])

  const fetchAllRoutes = async () => {
    try {
  const response = await axios.get("/api/routes")
      setAllRoutes(response.data)
    } catch (err) {
      console.error("Failed to fetch routes", err)
    }
  }

  const handleCreatePool = async () => {
    try {
      setLoading(true)
  const response = await axios.post("/api/pools", {
        shipIds: selectedShips,
        year,
      })
      setMembers(response.data.members)
      setSuccess("Pool created successfully")
      setError(null)
    } catch (err) {
      setError("Failed to create pool: " + (err as any).response?.data?.error)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const totalCbBefore = members.reduce((sum, m) => sum + m.cbBefore, 0)
  const totalCbAfter = members.reduce((sum, m) => sum + m.cbAfter, 0)
  const isValid = totalCbBefore >= 0

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(Number.parseInt(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Select Ships</label>
        <div className="grid grid-cols-2 gap-2 mb-4">
          {allRoutes.map((route) => (
            <label key={route.id} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedShips.includes(route.routeId)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedShips([...selectedShips, route.routeId])
                  } else {
                    setSelectedShips(selectedShips.filter((s) => s !== route.routeId))
                  }
                }}
                className="mr-2"
              />
              <span className="text-sm">
                {route.routeId} ({route.vesselType})
              </span>
            </label>
          ))}
        </div>

        <button
          onClick={handleCreatePool}
          disabled={!isValid || loading}
          className={`w-full px-4 py-2 rounded-md text-white font-medium ${
            isValid && !loading ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400"
          }`}
        >
          {loading ? "Creating Pool..." : "Create Pool"}
        </button>
      </div>

      {error && <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">{error}</div>}

      {success && <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">{success}</div>}

      {members.length > 0 && (
        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold mb-4">Pool Summary</h3>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className={`p-4 rounded-lg ${totalCbBefore >= 0 ? "bg-green-50" : "bg-red-50"}`}>
              <p className="text-sm text-gray-600">Total CB Before</p>
              <p className={`text-2xl font-bold ${totalCbBefore >= 0 ? "text-green-600" : "text-red-600"}`}>
                {totalCbBefore.toFixed(2)}
              </p>
            </div>
            <div className={`p-4 rounded-lg ${totalCbAfter >= 0 ? "bg-green-50" : "bg-red-50"}`}>
              <p className="text-sm text-gray-600">Total CB After</p>
              <p className={`text-2xl font-bold ${totalCbAfter >= 0 ? "text-green-600" : "text-red-600"}`}>
                {totalCbAfter.toFixed(2)}
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Members</p>
              <p className="text-2xl font-bold text-blue-600">{members.length}</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Ship ID</th>
                  <th className="px-4 py-3 text-left font-semibold">CB Before</th>
                  <th className="px-4 py-3 text-left font-semibold">CB After</th>
                  <th className="px-4 py-3 text-left font-semibold">Change</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member) => (
                  <tr key={member.shipId} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{member.shipId}</td>
                    <td className="px-4 py-3">{member.cbBefore.toFixed(2)}</td>
                    <td className="px-4 py-3">{member.cbAfter.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={member.cbAfter >= member.cbBefore ? "text-green-600" : "text-red-600"}>
                        {(member.cbAfter - member.cbBefore).toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
