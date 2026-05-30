import { useState } from "react";
import { Umbrella, Plus, Check, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";

type LeaveRequest = {
  id: number;
  employeeName: string;
  type: string;
  status: "pending" | "approved" | "rejected";
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
};

const leaveRequests: LeaveRequest[] = [
  {
    id: 1,
    employeeName: "Marie Dupont",
    type: "Congé payé",
    status: "pending",
    startDate: "01/06/2025",
    endDate: "05/06/2025",
    days: 5,
    reason: "Vacances en famille",
  },
  {
    id: 2,
    employeeName: "Pierre Dubois",
    type: "Congé payé",
    status: "pending",
    startDate: "10/06/2025",
    endDate: "12/06/2025",
    days: 3,
    reason: "Mariage d'un ami",
  },
  {
    id: 3,
    employeeName: "Jean Martin",
    type: "RTT",
    status: "approved",
    startDate: "15/05/2025",
    endDate: "16/05/2025",
    days: 2,
    reason: "Repos",
  },
  {
    id: 4,
    employeeName: "Sophie Bernard",
    type: "Congé payé",
    status: "approved",
    startDate: "20/05/2025",
    endDate: "22/05/2025",
    days: 3,
    reason: "Week-end prolongé",
  },
  {
    id: 5,
    employeeName: "Luc Petit",
    type: "Maladie",
    status: "rejected",
    startDate: "01/05/2025",
    endDate: "01/05/2025",
    days: 1,
    reason: "Grippe",
  },
];

const employeeBalances = [
  {
    name: "Jean Martin",
    role: "Chef de cuisine",
    leaves: [
      { type: "Congé payé", used: 12, total: 25, color: "#2b6cb0" },
      { type: "RTT", used: 4, total: 12, color: "#2b6cb0" },
      { type: "Formation", used: 0, total: 5, color: "#2b6cb0" },
    ],
    pending: 0,
  },
  {
    name: "Marie Dupont",
    role: "Serveuse",
    leaves: [
      { type: "Congé payé", used: 8, total: 25, color: "#2b6cb0" },
      { type: "RTT", used: 2, total: 12, color: "#2b6cb0" },
      { type: "Formation", used: 0, total: 5, color: "#2b6cb0" },
    ],
    pending: 1,
  },
  {
    name: "Pierre Dubois",
    role: "Commis de cuisine",
    leaves: [
      { type: "Congé payé", used: 10, total: 25, color: "#2b6cb0" },
      { type: "RTT", used: 5, total: 12, color: "#2b6cb0" },
      { type: "Formation", used: 2, total: 5, color: "#2b6cb0" },
    ],
    pending: 1,
  },
];

export function Conges() {
  const [decisionModalOpen, setDecisionModalOpen] = useState(false);
  const [newLeaveModalOpen, setNewLeaveModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(
    null
  );

  const pendingRequests = leaveRequests.filter((r) => r.status === "pending");
  const approvedRequests = leaveRequests.filter((r) => r.status === "approved");
  const rejectedRequests = leaveRequests.filter((r) => r.status === "rejected");

  const openDecisionModal = (request: LeaveRequest) => {
    setSelectedRequest(request);
    setDecisionModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-bold text-[#1a202c] dark:text-[#f1f5f9] flex items-center gap-2">
          <Umbrella size={28} />
          Gestion des Congés
        </h1>
        <button
          onClick={() => setNewLeaveModalOpen(true)}
          className="bg-[#2b6cb0] hover:bg-[#2c5282] text-white px-4 py-2 rounded-md flex items-center gap-2"
        >
          <Plus size={20} />＋ Nouvelle demande
        </button>
      </div>

      {/* Alerts */}
      <div className="space-y-3">
        <div className="bg-[#fef3c7] dark:bg-[#78350f] border border-[#fbbf24] dark:border-[#a16207] rounded-lg p-4 text-[#78350f] dark:text-[#fef3c7]">
          ⏳ 2 demande(s) en attente d'approbation
        </div>
        <div className="bg-[#dbeafe] dark:bg-[#1e3a8a] border border-[#3b82f6] dark:border-[#2563eb] rounded-lg p-4 text-[#1e40af] dark:text-[#dbeafe]">
          🌂 Absents aujourd'hui : Marie Dupont
        </div>
      </div>

      {/* Tabs */}
      <Tabs.Root defaultValue="pending">
        <Tabs.List className="flex gap-4 border-b border-[#e2e8f0] dark:border-[#334155]">
          <Tabs.Trigger
            value="pending"
            className="px-4 py-2 text-[#718096] dark:text-[#94a3b8] data-[state=active]:text-[#2b6cb0] data-[state=active]:border-b-2 data-[state=active]:border-[#2b6cb0] -mb-px"
          >
            En attente ({pendingRequests.length})
          </Tabs.Trigger>
          <Tabs.Trigger
            value="approved"
            className="px-4 py-2 text-[#718096] dark:text-[#94a3b8] data-[state=active]:text-[#2b6cb0] data-[state=active]:border-b-2 data-[state=active]:border-[#2b6cb0] -mb-px"
          >
            Approuvés ({approvedRequests.length})
          </Tabs.Trigger>
          <Tabs.Trigger
            value="rejected"
            className="px-4 py-2 text-[#718096] dark:text-[#94a3b8] data-[state=active]:text-[#2b6cb0] data-[state=active]:border-b-2 data-[state=active]:border-[#2b6cb0] -mb-px"
          >
            Refusés ({rejectedRequests.length})
          </Tabs.Trigger>
          <Tabs.Trigger
            value="balances"
            className="px-4 py-2 text-[#718096] dark:text-[#94a3b8] data-[state=active]:text-[#2b6cb0] data-[state=active]:border-b-2 data-[state=active]:border-[#2b6cb0] -mb-px"
          >
            Soldes
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="pending" className="mt-6 space-y-4">
          {pendingRequests.map((request) => (
            <div
              key={request.id}
              className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-[#1a202c] dark:text-[#f1f5f9]">
                    {request.employeeName}
                  </span>
                  <span className="bg-[#2b6cb0] bg-opacity-10 text-[#2b6cb0] px-3 py-1 rounded-full text-sm">
                    {request.type}
                  </span>
                  <span className="bg-[#ed8936] bg-opacity-10 text-[#ed8936] px-3 py-1 rounded-full text-sm">
                    En attente
                  </span>
                </div>
              </div>
              <div className="text-[#718096] dark:text-[#94a3b8] text-sm mb-2">
                {request.startDate} → {request.endDate} · {request.days} jour(s)
              </div>
              <div className="text-[#718096] dark:text-[#94a3b8] italic text-sm mb-4">
                "{request.reason}"
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => openDecisionModal(request)}
                  className="border border-[#38a169] text-[#38a169] hover:bg-[#38a169] hover:bg-opacity-10 px-4 py-2 rounded-md text-sm flex items-center gap-1"
                >
                  <Check size={16} />
                  Décider
                </button>
                <button className="text-[#e53e3e] hover:bg-[#e53e3e] hover:bg-opacity-10 px-4 py-2 rounded-md text-sm">
                  <X size={16} />
                </button>
              </div>
            </div>
          ))}
        </Tabs.Content>

        <Tabs.Content value="approved" className="mt-6 space-y-4">
          {approvedRequests.map((request) => (
            <div
              key={request.id}
              className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-[#1a202c] dark:text-[#f1f5f9]">
                    {request.employeeName}
                  </span>
                  <span className="bg-[#2b6cb0] bg-opacity-10 text-[#2b6cb0] px-3 py-1 rounded-full text-sm">
                    {request.type}
                  </span>
                  <span className="bg-[#38a169] bg-opacity-10 text-[#38a169] px-3 py-1 rounded-full text-sm">
                    Approuvé
                  </span>
                </div>
              </div>
              <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
                {request.startDate} → {request.endDate} · {request.days} jour(s)
              </div>
            </div>
          ))}
        </Tabs.Content>

        <Tabs.Content value="rejected" className="mt-6 space-y-4">
          {rejectedRequests.map((request) => (
            <div
              key={request.id}
              className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-[#1a202c] dark:text-[#f1f5f9]">
                    {request.employeeName}
                  </span>
                  <span className="bg-[#2b6cb0] bg-opacity-10 text-[#2b6cb0] px-3 py-1 rounded-full text-sm">
                    {request.type}
                  </span>
                  <span className="bg-[#e53e3e] bg-opacity-10 text-[#e53e3e] px-3 py-1 rounded-full text-sm">
                    Refusé
                  </span>
                </div>
              </div>
              <div className="text-[#718096] dark:text-[#94a3b8] text-sm">
                {request.startDate} → {request.endDate} · {request.days} jour(s)
              </div>
            </div>
          ))}
        </Tabs.Content>

        <Tabs.Content value="balances" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {employeeBalances.map((employee, idx) => (
              <div
                key={idx}
                className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm"
              >
                <div className="mb-4">
                  <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9]">
                    {employee.name}
                  </div>
                  <div className="text-sm text-[#718096] dark:text-[#94a3b8]">
                    {employee.role}
                  </div>
                </div>
                <div className="space-y-3">
                  {employee.leaves.map((leave, lidx) => (
                    <div key={lidx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-[#1a202c] dark:text-[#f1f5f9]">
                          {leave.type}
                        </span>
                        <span className="text-[#718096] dark:text-[#94a3b8]">
                          {leave.used}/{leave.total}j ·{" "}
                          <span className="text-[#38a169] font-bold">
                            {leave.total - leave.used}j restants
                          </span>
                        </span>
                      </div>
                      <div className="w-full bg-[#e2e8f0] dark:bg-[#334155] rounded-full h-2">
                        <div
                          className="bg-[#2b6cb0] h-2 rounded-full"
                          style={{
                            width: `${(leave.used / leave.total) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                {employee.pending > 0 && (
                  <div className="mt-3 text-xs text-[#ed8936]">
                    ⏳ {employee.pending} demande(s) en attente
                  </div>
                )}
              </div>
            ))}
          </div>
        </Tabs.Content>
      </Tabs.Root>

      {/* Decision Modal */}
      <Dialog.Root open={decisionModalOpen} onOpenChange={setDecisionModalOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ffffff] dark:bg-[#1e293b] rounded-lg p-6 w-full max-w-md shadow-lg">
            <Dialog.Title className="text-xl font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-4">
              Décision manager
            </Dialog.Title>

            {selectedRequest && (
              <div className="space-y-4">
                <div className="bg-[#f7fafc] dark:bg-[#334155] rounded-lg p-4 space-y-2">
                  <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9]">
                    {selectedRequest.employeeName}
                  </div>
                  <div className="text-sm text-[#718096] dark:text-[#94a3b8]">
                    {selectedRequest.type}
                  </div>
                  <div className="text-sm text-[#718096] dark:text-[#94a3b8]">
                    {selectedRequest.startDate} → {selectedRequest.endDate} (
                    {selectedRequest.days} jours)
                  </div>
                  <div className="text-sm italic text-[#718096] dark:text-[#94a3b8]">
                    "{selectedRequest.reason}"
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#1a202c] dark:text-[#f1f5f9]">
                    Commentaire (optionnel)
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]"
                  />
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-[#38a169] hover:bg-[#2f855a] text-white px-4 py-3 rounded-md flex items-center justify-center gap-2">
                    <Check size={20} />
                    Approuver
                  </button>
                  <button className="flex-1 bg-[#e53e3e] hover:bg-[#c53030] text-white px-4 py-3 rounded-md flex items-center justify-center gap-2">
                    <X size={20} />
                    Refuser
                  </button>
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* New Leave Request Modal */}
      <Dialog.Root open={newLeaveModalOpen} onOpenChange={setNewLeaveModalOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ffffff] dark:bg-[#1e293b] rounded-lg p-6 w-full max-w-md shadow-lg max-h-[90vh] overflow-y-auto">
            <Dialog.Title className="text-xl font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-4">
              Nouvelle demande de congé
            </Dialog.Title>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-[#1a202c] dark:text-[#f1f5f9]">
                  Employé
                </label>
                <select className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]">
                  <option>Jean Martin</option>
                  <option>Marie Dupont</option>
                  <option>Pierre Dubois</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-1 text-[#1a202c] dark:text-[#f1f5f9]">
                  Type de congé
                </label>
                <select className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]">
                  <option>Congé payé</option>
                  <option>Maladie</option>
                  <option>Sans solde</option>
                  <option>RTT</option>
                  <option>Formation</option>
                  <option>Autre</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm mb-1 text-[#1a202c] dark:text-[#f1f5f9]">
                    Date début
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1 text-[#1a202c] dark:text-[#f1f5f9]">
                    Date fin
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]"
                  />
                </div>
              </div>

              <div className="text-sm text-[#718096] dark:text-[#94a3b8]">
                = 5 jour(s) ouvré(s)
              </div>

              <div>
                <label className="block text-sm mb-1 text-[#1a202c] dark:text-[#f1f5f9]">
                  Motif (optionnel)
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setNewLeaveModalOpen(false)}
                  className="flex-1 border border-[#e2e8f0] dark:border-[#334155] text-[#1a202c] dark:text-[#f1f5f9] hover:bg-[#f7fafc] dark:hover:bg-[#334155] px-4 py-2 rounded-md"
                >
                  Annuler
                </button>
                <button className="flex-1 bg-[#2b6cb0] hover:bg-[#2c5282] text-white px-4 py-2 rounded-md">
                  Soumettre
                </button>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
