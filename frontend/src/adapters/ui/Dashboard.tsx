"use client"

import { useState } from "react"
import { RoutesTab } from "./tabs/RoutesTab"
import { CompareTab } from "./tabs/CompareTab"
import { BankingTab } from "./tabs/BankingTab"
import { PoolingTab } from "./tabs/PoolingTab"

type TabType = "routes" | "compare" | "banking" | "pooling"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>("routes")

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Fuel EU Maritime Compliance</h1>
          <p className="text-gray-600">Dashboard for compliance balance management, banking, and pooling</p>
        </header>

        <div className="flex border-b border-gray-200 mb-6">
          <TabButton label="Routes" active={activeTab === "routes"} onClick={() => setActiveTab("routes")} />
          <TabButton label="Compare" active={activeTab === "compare"} onClick={() => setActiveTab("compare")} />
          <TabButton label="Banking" active={activeTab === "banking"} onClick={() => setActiveTab("banking")} />
          <TabButton label="Pooling" active={activeTab === "pooling"} onClick={() => setActiveTab("pooling")} />
        </div>

        <main className="bg-white rounded-lg shadow-sm p-6">
          {activeTab === "routes" && <RoutesTab />}
          {activeTab === "compare" && <CompareTab />}
          {activeTab === "banking" && <BankingTab />}
          {activeTab === "pooling" && <PoolingTab />}
        </main>
      </div>
    </div>
  )
}

interface TabButtonProps {
  label: string
  active: boolean
  onClick: () => void
}

function TabButton({ label, active, onClick }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 font-medium text-sm transition-colors ${
        active ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-900"
      }`}
    >
      {label}
    </button>
  )
}
