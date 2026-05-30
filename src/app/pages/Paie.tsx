import { DollarSign, Clock, TrendingUp } from "lucide-react";

const employeePayroll = [
  {
    name: "Jean Martin",
    role: "Chef de cuisine",
    normalHours: 140,
    overtimeHours: 12,
    hourlyRate: 18,
    normalCost: 2520,
    overtimeCost: 324,
  },
  {
    name: "Marie Dupont",
    role: "Serveuse",
    normalHours: 98,
    overtimeHours: 0,
    hourlyRate: 15,
    normalCost: 1470,
    overtimeCost: 0,
  },
  {
    name: "Pierre Dubois",
    role: "Commis de cuisine",
    normalHours: 92,
    overtimeHours: 2,
    hourlyRate: 13,
    normalCost: 1196,
    overtimeCost: 38,
  },
  {
    name: "Sophie Bernard",
    role: "Serveuse",
    normalHours: 76,
    overtimeHours: 0,
    hourlyRate: 15,
    normalCost: 1140,
    overtimeCost: 0,
  },
  {
    name: "Luc Petit",
    role: "Barman",
    normalHours: 85,
    overtimeHours: 2,
    hourlyRate: 16,
    normalCost: 1360,
    overtimeCost: 48,
  },
  {
    name: "Emma Moreau",
    role: "Plongeur",
    normalHours: 30,
    overtimeHours: 2,
    hourlyRate: 12,
    normalCost: 360,
    overtimeCost: 36,
  },
];

export function Paie() {
  const totalNormalHours = employeePayroll.reduce(
    (sum, emp) => sum + emp.normalHours,
    0
  );
  const totalOvertimeHours = employeePayroll.reduce(
    (sum, emp) => sum + emp.overtimeHours,
    0
  );
  const totalNormalCost = employeePayroll.reduce(
    (sum, emp) => sum + emp.normalCost,
    0
  );
  const totalOvertimeCost = employeePayroll.reduce(
    (sum, emp) => sum + emp.overtimeCost,
    0
  );
  const totalCost = totalNormalCost + totalOvertimeCost;

  return (
    <div className="space-y-6">
      <h1 className="text-[24px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
        Paie
      </h1>

      {/* Date range filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label className="text-sm text-[#718096] dark:text-[#94a3b8]">
            De
          </label>
          <input
            type="date"
            defaultValue="2025-06-01"
            className="px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9] text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-[#718096] dark:text-[#94a3b8]">À</label>
          <input
            type="date"
            defaultValue="2025-06-30"
            className="px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9] text-sm"
          />
        </div>
        <button className="border border-[#e2e8f0] dark:border-[#334155] text-[#1a202c] dark:text-[#f1f5f9] hover:bg-[#f7fafc] dark:hover:bg-[#334155] px-4 py-2 rounded-md text-sm">
          Ce mois
        </button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
              Masse salariale
            </div>
            <DollarSign size={20} className="text-[#ed8936]" />
          </div>
          <div className="text-[32px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
            {totalCost.toLocaleString()}€
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
              Heures normales
            </div>
            <Clock size={20} className="text-[#2b6cb0]" />
          </div>
          <div className="text-[32px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
            {totalNormalHours}h
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
              Heures sup
            </div>
            <TrendingUp size={20} className="text-[#e53e3e]" />
          </div>
          <div className="text-[32px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
            {totalOvertimeHours}h
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
              Coût heures sup
            </div>
            <TrendingUp size={20} className="text-[#ed8936]" />
          </div>
          <div className="text-[32px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
            {totalOvertimeCost}€
          </div>
        </div>
      </div>

      {/* Payroll table */}
      <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg shadow-sm overflow-hidden">
        <div className="p-4">
          <h3 className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-4">
            Détail par employé
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f7fafc] dark:bg-[#334155]">
              <tr>
                <th className="text-left px-4 py-3 text-[#718096] dark:text-[#94a3b8] font-medium text-sm">
                  Employé
                </th>
                <th className="text-left px-4 py-3 text-[#718096] dark:text-[#94a3b8] font-medium text-sm">
                  Poste
                </th>
                <th className="text-left px-4 py-3 text-[#718096] dark:text-[#94a3b8] font-medium text-sm">
                  H.normales
                </th>
                <th className="text-left px-4 py-3 text-[#718096] dark:text-[#94a3b8] font-medium text-sm">
                  H.sup
                </th>
                <th className="text-left px-4 py-3 text-[#718096] dark:text-[#94a3b8] font-medium text-sm">
                  Taux/h
                </th>
                <th className="text-left px-4 py-3 text-[#718096] dark:text-[#94a3b8] font-medium text-sm">
                  Coût normal
                </th>
                <th className="text-left px-4 py-3 text-[#ed8936] font-medium text-sm">
                  Coût sup
                </th>
                <th className="text-left px-4 py-3 text-[#718096] dark:text-[#94a3b8] font-medium text-sm">
                  TOTAL
                </th>
              </tr>
            </thead>
            <tbody>
              {employeePayroll.map((emp, idx) => (
                <tr
                  key={idx}
                  className="border-t border-[#e2e8f0] dark:border-[#334155]"
                >
                  <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                    {emp.name}
                  </td>
                  <td className="px-4 py-3 text-[#718096] dark:text-[#94a3b8]">
                    {emp.role}
                  </td>
                  <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                    {emp.normalHours}h
                  </td>
                  <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                    {emp.overtimeHours}h
                  </td>
                  <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                    {emp.hourlyRate}€
                  </td>
                  <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                    {emp.normalCost}€
                  </td>
                  <td className="px-4 py-3 text-[#ed8936]">
                    {emp.overtimeCost}€
                  </td>
                  <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9] font-bold">
                    {(emp.normalCost + emp.overtimeCost).toLocaleString()}€
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-[#e2e8f0] dark:border-[#334155] bg-[#f7fafc] dark:bg-[#334155] font-bold">
                <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                  TOTAL
                </td>
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                  {totalNormalHours}h
                </td>
                <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                  {totalOvertimeHours}h
                </td>
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                  {totalNormalCost.toLocaleString()}€
                </td>
                <td className="px-4 py-3 text-[#ed8936]">
                  {totalOvertimeCost}€
                </td>
                <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                  {totalCost.toLocaleString()}€
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
