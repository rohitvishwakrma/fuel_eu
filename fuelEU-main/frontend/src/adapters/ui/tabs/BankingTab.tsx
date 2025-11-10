"use client"

import { useState, useEffect } from "react"
import axios from "axios"

interface CBRecord {
  cbBefore: number
  applied: number
  cbAfter: number
}

export function BankingTab() {
  const [shipId, setShipId] = useState("R001")
  const [year, setYear] = useState(new Date().getFullYear())
  const [cbData, setCbData] = useState<CBRecord | null>(null)
  const [bankAmount, setBankAmount] = useState(0)
  const [applyAmount, setApplyAmount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    fetchCBData()
  }, [shipId, year])

  const fetchCBData = async () => {
    try {
      setLoading(true)
  const response = await axios.get(`/api/compliance/cb?shipId=${shipId}&year=${year}`)
      setCbData(response.data)
      setError(null)
    } catch (err) {
      setError("Failed to fetch compliance balance")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleBank = async () => {
    if (!cbData || cbData.cbBefore <= 0) {
      setError("Cannot bank negative or zero compliance balance")
      return
    }

    try {
  await axios.post("/api/banking/bank", {
        shipId,
        year,
        amount: bankAmount || cbData.cbBefore,
      })
      setSuccess("Compliance balance banked successfully")
      setBankAmount(0)
      await fetchCBData()
    } catch (err) {
      setError("Failed to bank compliance balance")
      console.error(err)
    }
  }

  const handleApply = async () => {
    try {
  await axios.post("/api/banking/apply", {
        shipId,
        year,
        amount: applyAmount,
      })
      setSuccess("Banked surplus applied successfully")
      setApplyAmount(0)
      await fetchCBData()
    } catch (err) {
      setError("Failed to apply banked surplus")
      console.error(err)
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ship ID</label>
          <input
            type="text"
            value={shipId}
            onChange={(e) => setShipId(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number.parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
      </div>

      {error && <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">{error}</div>}

      {success && <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">{success}</div>}

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : cbData ? (
        <>
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">CB Before</p>
              <p className="text-2xl font-bold text-blue-600">{cbData.cbBefore.toFixed(2)}</p>
              <p className="text-xs text-gray-500">gCO₂eq</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <p className="text-sm text-gray-600">Applied</p>
              <p className="text-2xl font-bold text-yellow-600">{cbData.applied.toFixed(2)}</p>
              <p className="text-xs text-gray-500">gCO₂eq</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">CB After</p>
              <p className="text-2xl font-bold text-green-600">{cbData.cbAfter.toFixed(2)}</p>
              <p className="text-xs text-gray-500">gCO₂eq</p>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Banking Actions</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount to Bank (gCO₂eq)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={bankAmount}
                    onChange={(e) => setBankAmount(Number.parseFloat(e.target.value))}
                    placeholder="Enter amount"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                    disabled={cbData.cbBefore <= 0}
                  />
                  <button
                    onClick={handleBank}
                    disabled={cbData.cbBefore <= 0 || bankAmount <= 0}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
                  >
                    Bank Surplus
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount to Apply (gCO₂eq)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={applyAmount}
                    onChange={(e) => setApplyAmount(Number.parseFloat(e.target.value))}
                    placeholder="Enter amount"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <button
                    onClick={handleApply}
                    disabled={applyAmount <= 0}
                    className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400"
                  >
                    Apply Banked
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}
