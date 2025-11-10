"use client";

import { useState } from "react";
import { RoutesTab } from "./tabs/RoutesTab";
import { CompareTab } from "./tabs/CompareTab";
import { BankingTab } from "./tabs/BankingTab";
import { PoolingTab } from "./tabs/PoolingTab";

type TabType = "routes" | "compare" | "banking" | "pooling";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>("routes");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100"> {/* Changed to gradient background */}
      <div className="max-w-7xl mx-auto p-6">
        <header className="mb-8 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Fuel EU Maritime Compliance
            </h1>
            <p className="text-gray-600 text-lg">
              Dashboard for compliance balance management, banking, and pooling
            </p>
          </div>
        </header>

        <div className="flex space-x-1 bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/20 mb-6">
          <TabButton
            label="Routes"
            active={activeTab === "routes"}
            onClick={() => setActiveTab("routes")}
          />
          <TabButton
            label="Compare"
            active={activeTab === "compare"}
            onClick={() => setActiveTab("compare")}
          />
          <TabButton
            label="Banking"
            active={activeTab === "banking"}
            onClick={() => setActiveTab("banking")}
          />
          <TabButton
            label="Pooling"
            active={activeTab === "pooling"}
            onClick={() => setActiveTab("pooling")}
          />
        </div>

        <main className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20">
          {activeTab === "routes" && <RoutesTab />}
          {activeTab === "compare" && <CompareTab />}
          {activeTab === "banking" && <BankingTab />}
          {activeTab === "pooling" && <PoolingTab />}
        </main>
      </div>
    </div>
  );
}

interface TabButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function TabButton({ label, active, onClick }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 py-4 px-6 font-medium text-sm transition-all duration-200 rounded-xl ${
        active
          ? "bg-blue-600 text-white shadow-md transform scale-105"
          : "text-gray-600 hover:text-blue-600 hover:bg-white/50"
      }`}
    >
      {label}
    </button>
  );
}
