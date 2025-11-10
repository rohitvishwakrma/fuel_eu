export default function ProjectOverview() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">Fuel EU Maritime Compliance Platform</h1>
          <p className="text-xl text-gray-600">
            Full-stack application for managing maritime fuel compliance, built with React + Vite (no Next.js)
          </p>
        </header>

        {/* Project Structure */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Project Structure</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Backend Card */}
            <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-600">
              <h3 className="text-2xl font-bold text-blue-600 mb-3">Backend</h3>
              <div className="space-y-2 text-gray-700 mb-4">
                <p>
                  <strong>Stack:</strong> Node.js 18.17.0 + Express
                </p>
                <p>
                  <strong>Port:</strong> 3001
                </p>
                <p>
                  <strong>Database:</strong> PostgreSQL
                </p>
                <p>
                  <strong>Architecture:</strong> Hexagonal (Ports & Adapters)
                </p>
              </div>
              <div className="bg-gray-50 rounded p-3 text-sm font-mono text-gray-800">
                <p>cd backend</p>
                <p>npm install</p>
                <p>npm run db:migrate</p>
                <p>npm run db:seed</p>
                <p>npm run dev</p>
              </div>
            </div>

            {/* Frontend Card */}
            <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-600">
              <h3 className="text-2xl font-bold text-green-600 mb-3">Frontend</h3>
              <div className="space-y-2 text-gray-700 mb-4">
                <p>
                  <strong>Stack:</strong> React 18.2.0 + Vite
                </p>
                <p>
                  <strong>Port:</strong> 3000
                </p>
                <p>
                  <strong>Styling:</strong> TailwindCSS v4
                </p>
                <p>
                  <strong>Visualization:</strong> Recharts
                </p>
              </div>
              <div className="bg-gray-50 rounded p-3 text-sm font-mono text-gray-800">
                <p>cd frontend</p>
                <p>npm install</p>
                <p>npm run dev</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Dashboard Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Routes Tab", desc: "View maritime routes with vessel & fuel data. Filter by type and year." },
              { title: "Compare Tab", desc: "Compare baseline vs. other routes. Target: 89.3368 gCO₂e/MJ" },
              { title: "Banking Tab", desc: "Bank positive compliance balances and apply surpluses." },
              { title: "Pooling Tab", desc: "Create compliance pools with automatic allocation." },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow p-4 border-t-4 border-indigo-500">
                <h4 className="font-bold text-gray-900">{feature.title}</h4>
                <p className="text-gray-600 text-sm mt-2">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Version Info */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Version Requirements</h2>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-3 px-4 font-bold text-gray-900">Component</th>
                  <th className="text-left py-3 px-4 font-bold text-gray-900">Version</th>
                  <th className="text-left py-3 px-4 font-bold text-gray-900">Notes</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { comp: "Node.js", ver: "18.17.0", note: "LTS until April 2025" },
                  { comp: "npm", ver: "9.6.0+", note: "Minimum version" },
                  { comp: "React", ver: "18.2.0", note: "No Next.js in this project" },
                  { comp: "TypeScript", ver: "5.3.3", note: "Strict mode enabled" },
                  { comp: "PostgreSQL", ver: "14+", note: "For production" },
                ].map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">{item.comp}</td>
                    <td className="py-3 px-4 text-gray-700">{item.ver}</td>
                    <td className="py-3 px-4 text-gray-600">{item.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Quick Start */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Quick Start</h2>
          <div className="space-y-4">
            {[
              { num: 1, title: "Install Node.js", cmd: "nvm install 18.17.0" },
              { num: 2, title: "Setup PostgreSQL", cmd: "createdb fueleu" },
              { num: 3, title: "Backend Setup", cmd: "cd backend && npm install && npm run db:migrate" },
              { num: 4, title: "Backend Start", cmd: "npm run dev (port 3001)" },
              { num: 5, title: "Frontend Start", cmd: "cd frontend && npm install && npm run dev (port 3000)" },
            ].map((step) => (
              <div key={step.num} className="bg-white rounded-lg shadow p-4 flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  {step.num}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">{step.title}</p>
                  <p className="text-gray-600 text-sm mt-1 font-mono bg-gray-50 p-2 rounded">{step.cmd}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Documentation Files */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Documentation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { file: "README.md", desc: "Full architecture & API documentation" },
              { file: "INSTALLATION_GUIDE.md", desc: "Step-by-step setup for all OS" },
              { file: "VERSION_CONTROL.md", desc: "Node/npm versions & dependencies" },
              { file: "GIT_COMMIT_GUIDE.md", desc: "Git workflow & best practices" },
              { file: "DEPLOYMENT.md", desc: "Production deployment guide" },
              { file: "AGENT_WORKFLOW.md", desc: "How AI was used to build this" },
              { file: "REFLECTION.md", desc: "Development insights & learnings" },
            ].map((doc, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow p-4 border-l-4 border-purple-500">
                <p className="font-bold text-gray-900 text-sm">{doc.file}</p>
                <p className="text-gray-600 text-xs mt-2">{doc.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* API Endpoints */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">API Endpoints</h2>
          <div className="bg-gray-900 text-gray-100 rounded-lg shadow-lg p-6 font-mono text-sm overflow-x-auto">
            <div className="space-y-2">
              <p>
                <span className="text-green-400">GET</span> /routes
              </p>
              <p>
                <span className="text-yellow-400">POST</span> /routes/:id/baseline
              </p>
              <p>
                <span className="text-green-400">GET</span> /routes/comparison?year=2024
              </p>
              <p className="mt-3 text-gray-500">// Compliance</p>
              <p>
                <span className="text-green-400">GET</span> /compliance/cb?shipId=R001&year=2024
              </p>
              <p>
                <span className="text-green-400">GET</span> /compliance/adjusted-cb?shipId=R001&year=2024
              </p>
              <p className="mt-3 text-gray-500">// Banking</p>
              <p>
                <span className="text-yellow-400">POST</span> /banking/bank
              </p>
              <p>
                <span className="text-yellow-400">POST</span> /banking/apply
              </p>
              <p className="mt-3 text-gray-500">// Pooling</p>
              <p>
                <span className="text-yellow-400">POST</span> /pools
              </p>
            </div>
          </div>
        </section>

        {/* Database Schema */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Database Schema</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { table: "routes", cols: "route_id, vessel_type, fuel_type, year, ghg_intensity, ..." },
              { table: "ship_compliance", cols: "ship_id, year, cb_gco2eq, created_at" },
              { table: "bank_entries", cols: "ship_id, year, amount_gco2eq, created_at" },
              { table: "pools", cols: "year, created_at" },
              { table: "pool_members", cols: "pool_id, ship_id, cb_before, cb_after" },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow p-4">
                <p className="font-bold text-gray-900 text-blue-600">{item.table}</p>
                <p className="text-gray-600 text-sm mt-2 font-mono">{item.cols}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Constants */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Constants</h2>
          <div className="bg-blue-50 rounded-lg shadow p-6 border-l-4 border-blue-600">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="font-bold text-gray-900">Target GHG Intensity</p>
                <p className="text-2xl font-mono text-blue-600 mt-2">89.3368 gCO₂e/MJ</p>
                <p className="text-gray-600 text-sm mt-2">2% reduction target for 2025</p>
              </div>
              <div>
                <p className="font-bold text-gray-900">Energy Conversion Factor</p>
                <p className="text-2xl font-mono text-blue-600 mt-2">41,000 MJ/t</p>
                <p className="text-gray-600 text-sm mt-2">Standard fuel energy content</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-300 text-center text-gray-600">
          <p>Fuel EU Maritime Compliance Platform | Built with React + Vite + Node.js + PostgreSQL</p>
          <p className="text-sm mt-2">Hexagonal Architecture | TypeScript | Full Documentation Included</p>
        </footer>
      </div>
    </div>
  )
}
