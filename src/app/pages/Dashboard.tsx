import { Users, Clock, DollarSign, Umbrella } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";

const chartData = [
  { day: "Lun", hours: 18 },
  { day: "Mar", hours: 22 },
  { day: "Mer", hours: 20 },
  { day: "Jeu", hours: 24 },
  { day: "Ven", hours: 26 },
  { day: "Sam", hours: 18 },
  { day: "Dim", hours: 14.5 },
];

const employeeHours = [
  { name: "Jean Martin", semaine: 35, hSup: 3, mois: 140, hSupMois: 12 },
  { name: "Marie Dupont", semaine: 28, hSup: 0, mois: 98, hSupMois: 0 },
  { name: "Pierre Dubois", semaine: 25.5, hSup: 0.5, mois: 92, hSupMois: 2 },
  { name: "Sophie Bernard", semaine: 20, hSup: 0, mois: 76, hSupMois: 0 },
  { name: "Luc Petit", semaine: 24, hSup: 0, mois: 85, hSupMois: 2 },
  { name: "Emma Moreau", semaine: 10, hSup: 0, mois: 30, hSupMois: 2 },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Title */}
      <h1 className="text-[24px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
        🍽️ Le Quai Planning
      </h1>

      {/* Alert banner */}
      <div className="bg-[#fef3c7] dark:bg-[#78350f] border border-[#fbbf24] dark:border-[#a16207] rounded-lg p-4 text-[#78350f] dark:text-[#fef3c7]">
        ⚠ 2 demande(s) de congé en attente d'approbation
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
              Employés actifs
            </div>
            <Users size={20} className="text-[#2b6cb0]" />
          </div>
          <div className="text-[32px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
            6
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
              Heures/semaine
            </div>
            <Clock size={20} className="text-[#38a169]" />
          </div>
          <div className="text-[32px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
            142.5h
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
              Masse salariale
            </div>
            <DollarSign size={20} className="text-[#ed8936]" />
          </div>
          <div className="text-[32px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
            1 840€
          </div>
          <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
            Cette semaine
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
              Absents auj.
            </div>
            <Umbrella size={20} className="text-[#e53e3e]" />
          </div>
          <div className="text-[32px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
            1
          </div>
          <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
            En congé
          </div>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Bar chart */}
        <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
          <h3 className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-4">
            Heures travaillées (7 jours)
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis
                dataKey="day"
                stroke="#718096"
                tick={{ fill: "#718096" }}
              />
              <YAxis stroke="#718096" tick={{ fill: "#718096" }} />
              <Bar dataKey="hours" fill="#2b6cb0" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary card */}
        <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
          <h3 className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-4">
            Résumé global
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#f7fafc] dark:bg-[#334155] rounded-md p-3">
              <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
                Heures semaine
              </div>
              <div className="text-xl font-bold text-[#1a202c] dark:text-[#f1f5f9]">
                142.5h
              </div>
            </div>
            <div className="bg-[#f7fafc] dark:bg-[#334155] rounded-md p-3">
              <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
                Heures mois
              </div>
              <div className="text-xl font-bold text-[#1a202c] dark:text-[#f1f5f9]">
                521h
              </div>
            </div>
            <div className="bg-[#f7fafc] dark:bg-[#334155] rounded-md p-3">
              <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
                Masse semaine
              </div>
              <div className="text-xl font-bold text-[#1a202c] dark:text-[#f1f5f9]">
                1840€
              </div>
            </div>
            <div className="bg-[#f7fafc] dark:bg-[#334155] rounded-md p-3">
              <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
                Masse mois
              </div>
              <div className="text-xl font-bold text-[#1a202c] dark:text-[#f1f5f9]">
                6720€
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Employee hours table */}
      <div className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg shadow-sm overflow-hidden">
        <div className="p-4">
          <h3 className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-4">
            Heures par employé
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
                  Semaine
                </th>
                <th className="text-left px-4 py-3 text-[#ed8936] font-medium text-sm">
                  H.Sup sem.
                </th>
                <th className="text-left px-4 py-3 text-[#718096] dark:text-[#94a3b8] font-medium text-sm">
                  Mois
                </th>
                <th className="text-left px-4 py-3 text-[#ed8936] font-medium text-sm">
                  H.Sup mois
                </th>
              </tr>
            </thead>
            <tbody>
              {employeeHours.map((emp, idx) => (
                <tr
                  key={idx}
                  className="border-t border-[#e2e8f0] dark:border-[#334155]"
                >
                  <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                    {emp.name}
                  </td>
                  <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                    {emp.semaine}h
                  </td>
                  <td className="px-4 py-3 text-[#ed8936]">{emp.hSup}h</td>
                  <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                    {emp.mois}h
                  </td>
                  <td className="px-4 py-3 text-[#ed8936]">{emp.hSupMois}h</td>
                </tr>
              ))}
              <tr className="border-t-2 border-[#e2e8f0] dark:border-[#334155] bg-[#f7fafc] dark:bg-[#334155] font-bold">
                <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                  TOTAL
                </td>
                <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                  142.5h
                </td>
                <td className="px-4 py-3 text-[#ed8936]">3.5h</td>
                <td className="px-4 py-3 text-[#1a202c] dark:text-[#f1f5f9]">
                  521h
                </td>
                <td className="px-4 py-3 text-[#ed8936]">18h</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
