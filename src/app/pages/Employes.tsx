import { useState } from "react";
import { Euro, Clock, Plus } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Switch from "@radix-ui/react-switch";

type Employee = {
  id: number;
  name: string;
  role: string;
  hourlyRate: number;
  overtimeRate: number;
  contractHours: number;
  active: boolean;
};

const initialEmployees: Employee[] = [
  {
    id: 1,
    name: "Jean Martin",
    role: "Chef de cuisine",
    hourlyRate: 18,
    overtimeRate: 27,
    contractHours: 35,
    active: true,
  },
  {
    id: 2,
    name: "Marie Dupont",
    role: "Serveuse",
    hourlyRate: 15,
    overtimeRate: 22,
    contractHours: 28,
    active: true,
  },
  {
    id: 3,
    name: "Pierre Dubois",
    role: "Commis de cuisine",
    hourlyRate: 13,
    overtimeRate: 19,
    contractHours: 35,
    active: true,
  },
  {
    id: 4,
    name: "Sophie Bernard",
    role: "Serveuse",
    hourlyRate: 15,
    overtimeRate: 22,
    contractHours: 20,
    active: true,
  },
  {
    id: 5,
    name: "Luc Petit",
    role: "Barman",
    hourlyRate: 16,
    overtimeRate: 24,
    contractHours: 35,
    active: true,
  },
  {
    id: 6,
    name: "Emma Moreau",
    role: "Plongeur",
    hourlyRate: 12,
    overtimeRate: 18,
    contractHours: 10,
    active: true,
  },
];

export function Employes() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    hourlyRate: "",
    overtimeRate: "",
    contractHours: "",
    active: true,
  });

  const handleOpenModal = (employee?: Employee) => {
    if (employee) {
      setEditingEmployee(employee);
      setFormData({
        name: employee.name,
        role: employee.role,
        hourlyRate: String(employee.hourlyRate),
        overtimeRate: String(employee.overtimeRate),
        contractHours: String(employee.contractHours),
        active: employee.active,
      });
    } else {
      setEditingEmployee(null);
      setFormData({
        name: "",
        role: "",
        hourlyRate: "",
        overtimeRate: "",
        contractHours: "",
        active: true,
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = () => {
    if (editingEmployee) {
      setEmployees(
        employees.map((emp) =>
          emp.id === editingEmployee.id
            ? {
                ...emp,
                name: formData.name,
                role: formData.role,
                hourlyRate: Number(formData.hourlyRate),
                overtimeRate: Number(formData.overtimeRate),
                contractHours: Number(formData.contractHours),
                active: formData.active,
              }
            : emp
        )
      );
    } else {
      const newEmployee: Employee = {
        id: Math.max(...employees.map((e) => e.id)) + 1,
        name: formData.name,
        role: formData.role,
        hourlyRate: Number(formData.hourlyRate),
        overtimeRate: Number(formData.overtimeRate),
        contractHours: Number(formData.contractHours),
        active: formData.active,
      };
      setEmployees([...employees, newEmployee]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
          Employés
        </h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-[#2b6cb0] hover:bg-[#2c5282] text-white px-4 py-2 rounded-md flex items-center gap-2"
        >
          <Plus size={20} />＋ Nouvel employé
        </button>
      </div>

      {/* Employee cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees.map((employee) => (
          <div
            key={employee.id}
            className="bg-[#ffffff] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm relative"
          >
            {/* Active badge */}
            <div className="absolute top-4 right-4">
              <span className="bg-[#38a169] text-white text-xs px-2 py-1 rounded-full">
                Actif
              </span>
            </div>

            {/* Name and role */}
            <div className="mb-4">
              <h3 className="font-bold text-[16px] text-[#1a202c] dark:text-[#f1f5f9] mb-1">
                {employee.name}
              </h3>
              <span className="inline-block bg-[#2b6cb0] bg-opacity-10 text-[#2b6cb0] dark:bg-opacity-20 px-3 py-1 rounded-full text-sm">
                {employee.role}
              </span>
            </div>

            {/* Rates */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-[#718096] dark:text-[#94a3b8] text-sm">
                <Euro size={16} />
                <span>
                  {employee.hourlyRate}€/h normal · {employee.overtimeRate}€/h
                  sup
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#718096] dark:text-[#94a3b8] text-sm">
                <Clock size={16} />
                <span>{employee.contractHours}h/sem contractuelles</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => handleOpenModal(employee)}
                className="flex-1 border border-[#2b6cb0] text-[#2b6cb0] hover:bg-[#2b6cb0] hover:bg-opacity-10 px-3 py-2 rounded-md text-sm"
              >
                Modifier
              </button>
              <button
                onClick={() => handleDelete(employee.id)}
                className="flex-1 text-[#e53e3e] hover:bg-[#e53e3e] hover:bg-opacity-10 px-3 py-2 rounded-md text-sm"
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Dialog.Root open={isModalOpen} onOpenChange={setIsModalOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ffffff] dark:bg-[#1e293b] rounded-lg p-6 w-full max-w-md shadow-lg max-h-[90vh] overflow-y-auto">
            <Dialog.Title className="text-xl font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-4">
              {editingEmployee ? "Modifier employé" : "Nouvel employé"}
            </Dialog.Title>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-[#1a202c] dark:text-[#f1f5f9]">
                  Nom complet
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 text-[#1a202c] dark:text-[#f1f5f9]">
                  Poste
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 text-[#1a202c] dark:text-[#f1f5f9]">
                  Taux horaire normal (€)
                </label>
                <input
                  type="number"
                  value={formData.hourlyRate}
                  onChange={(e) =>
                    setFormData({ ...formData, hourlyRate: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 text-[#1a202c] dark:text-[#f1f5f9]">
                  Taux heures sup (€)
                </label>
                <input
                  type="number"
                  value={formData.overtimeRate}
                  onChange={(e) =>
                    setFormData({ ...formData, overtimeRate: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 text-[#1a202c] dark:text-[#f1f5f9]">
                  Heures contractuelles/sem
                </label>
                <input
                  type="number"
                  value={formData.contractHours}
                  onChange={(e) =>
                    setFormData({ ...formData, contractHours: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]"
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm text-[#1a202c] dark:text-[#f1f5f9]">
                  Employé actif
                </label>
                <Switch.Root
                  checked={formData.active}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, active: checked })
                  }
                  className="w-11 h-6 bg-[#cbd5e0] dark:bg-[#4a5568] rounded-full relative data-[state=checked]:bg-[#2b6cb0]"
                >
                  <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
                </Switch.Root>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 border border-[#e2e8f0] dark:border-[#334155] text-[#1a202c] dark:text-[#f1f5f9] hover:bg-[#f7fafc] dark:hover:bg-[#334155] px-4 py-2 rounded-md"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-[#2b6cb0] hover:bg-[#2c5282] text-white px-4 py-2 rounded-md"
                >
                  {editingEmployee ? "Modifier" : "Créer"}
                </button>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
