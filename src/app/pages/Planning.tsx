import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Sparkles,
  Copy,
  Plus,
  Pencil,
  Trash2,
  FileSpreadsheet,
  Loader2,
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import * as XLSX from "xlsx";

type Shift = {
  id: number;
  employeeName: string;
  startTime: string;
  endTime: string;
};

type DayShifts = {
  [key: string]: Shift[];
};

const daysOfWeek = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const daysData = [
  { short: "Lun", number: 2, isToday: false },
  { short: "Mar", number: 3, isToday: false },
  { short: "Mer", number: 4, isToday: true },
  { short: "Jeu", number: 5, isToday: false },
  { short: "Ven", number: 6, isToday: false },
  { short: "Sam", number: 7, isToday: false },
  { short: "Dim", number: 8, isToday: false },
];

const initialShifts: DayShifts = {
  Lun: [
    { id: 1, employeeName: "Jean Martin", startTime: "10:00", endTime: "18:00" },
    { id: 2, employeeName: "Marie Dupont", startTime: "12:00", endTime: "20:00" },
  ],
  Mar: [
    { id: 3, employeeName: "Pierre Dubois", startTime: "09:00", endTime: "17:00" },
  ],
  Mer: [
    { id: 4, employeeName: "Sophie Bernard", startTime: "11:00", endTime: "19:00" },
    { id: 5, employeeName: "Luc Petit", startTime: "15:00", endTime: "23:00" },
  ],
  Jeu: [],
  Ven: [
    { id: 6, employeeName: "Emma Moreau", startTime: "08:00", endTime: "16:00" },
  ],
  Sam: [
    { id: 7, employeeName: "Jean Martin", startTime: "10:00", endTime: "22:00" },
    { id: 8, employeeName: "Marie Dupont", startTime: "10:00", endTime: "22:00" },
  ],
  Dim: [],
};

export function Planning() {
  const [shifts, setShifts] = useState<DayShifts>(initialShifts);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportPeriod, setExportPeriod] = useState("week");
  const [exportEmployee, setExportEmployee] = useState("all");
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiResults, setAiResults] = useState(false);

  const handleExportExcel = () => {
    // Créer les données pour Excel
    const exportData: any[] = [];

    // En-tête
    exportData.push(["Planning - Le Quai Restaurant", "", "", ""]);
    exportData.push(["Semaine du 2 au 8 Juin 2025", "", "", ""]);
    exportData.push([]);

    // En-têtes de colonnes
    exportData.push(["Jour", "Employé", "Début", "Fin", "Durée"]);

    // Données des shifts
    daysData.forEach((day) => {
      const dayShifts = shifts[day.short] || [];
      if (dayShifts.length === 0) {
        exportData.push([`${day.short} ${day.number}`, "Aucun shift", "", "", ""]);
      } else {
        dayShifts.forEach((shift, idx) => {
          const start = shift.startTime;
          const end = shift.endTime;
          const startH = parseInt(start.split(":")[0]);
          const startM = parseInt(start.split(":")[1]);
          const endH = parseInt(end.split(":")[0]);
          const endM = parseInt(end.split(":")[1]);
          const duration = (endH * 60 + endM - (startH * 60 + startM)) / 60;

          exportData.push([
            idx === 0 ? `${day.short} ${day.number}` : "",
            shift.employeeName,
            start,
            end,
            `${duration.toFixed(1)}h`,
          ]);
        });
      }
    });

    // Créer le workbook
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(exportData);

    // Définir la largeur des colonnes
    ws["!cols"] = [
      { wch: 15 },
      { wch: 20 },
      { wch: 10 },
      { wch: 10 },
      { wch: 10 },
    ];

    XLSX.utils.book_append_sheet(wb, ws, "Planning");

    // Télécharger le fichier
    XLSX.writeFile(wb, "Planning_LeQuai_Juin2025.xlsx");
    setExportModalOpen(false);
  };

  const handleAiAnalysis = () => {
    setAiAnalyzing(true);
    setTimeout(() => {
      setAiAnalyzing(false);
      setAiResults(true);
    }, 2000);
  };

  const handleNewAnalysis = () => {
    setAiResults(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[24px] font-bold text-[#1a202c] dark:text-[#f1f5f9]">
          Planning
        </h1>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setExportModalOpen(true)}
            className="border border-[#e2e8f0] dark:border-[#334155] text-[#1a202c] dark:text-[#f1f5f9] hover:bg-[#f7fafc] dark:hover:bg-[#334155] px-3 py-2 rounded-md flex items-center gap-2 text-sm"
          >
            <Download size={16} />
            Exporter
          </button>
          <button
            onClick={() => setAiModalOpen(true)}
            className="border border-[#e2e8f0] dark:border-[#334155] text-[#1a202c] dark:text-[#f1f5f9] hover:bg-[#f7fafc] dark:hover:bg-[#334155] px-3 py-2 rounded-md flex items-center gap-2 text-sm"
          >
            <Sparkles size={16} />
            IA
          </button>
          <button className="border border-[#e2e8f0] dark:border-[#334155] text-[#1a202c] dark:text-[#f1f5f9] hover:bg-[#f7fafc] dark:hover:bg-[#334155] px-3 py-2 rounded-md flex items-center gap-2 text-sm">
            <Copy size={16} />
            Dupliquer
          </button>
          <button className="bg-[#2b6cb0] hover:bg-[#2c5282] text-white px-3 py-2 rounded-md flex items-center gap-2 text-sm">
            <Plus size={16} />＋ Shift
          </button>
        </div>
      </div>

      {/* Week navigation */}
      <div className="flex items-center justify-center gap-4">
        <button className="p-2 hover:bg-[#f7fafc] dark:hover:bg-[#334155] rounded-md">
          <ChevronLeft size={20} />
        </button>
        <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9]">
          2 Juin — 8 Juin 2025
        </div>
        <button className="p-2 hover:bg-[#f7fafc] dark:hover:bg-[#334155] rounded-md">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
        {daysData.map((day, idx) => (
          <div
            key={idx}
            className={`bg-[#ffffff] dark:bg-[#1e293b] border ${
              day.isToday
                ? "ring-2 ring-[#2b6cb0]"
                : "border-[#e2e8f0] dark:border-[#334155]"
            } rounded-lg p-3 shadow-sm min-h-[200px] flex flex-col`}
          >
            {/* Day header */}
            <div className="text-center mb-3">
              <div className="text-[#718096] dark:text-[#94a3b8] text-xs">
                {day.short}
              </div>
              <div
                className={`text-lg font-bold ${
                  day.isToday
                    ? "text-[#2b6cb0]"
                    : "text-[#1a202c] dark:text-[#f1f5f9]"
                }`}
              >
                {day.number}
              </div>
            </div>

            {/* Shifts */}
            <div className="space-y-2 flex-1">
              {shifts[day.short]?.map((shift) => (
                <div
                  key={shift.id}
                  className="bg-[#2b6cb0] bg-opacity-10 dark:bg-opacity-20 border border-[#2b6cb0] border-opacity-20 rounded-md p-2 group cursor-pointer hover:bg-opacity-20"
                >
                  <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9] text-sm truncate">
                    {shift.employeeName}
                  </div>
                  <div className="text-[#718096] dark:text-[#94a3b8] text-xs">
                    {shift.startTime} - {shift.endTime}
                  </div>
                  <div className="hidden group-hover:flex gap-2 mt-2">
                    <button className="text-[#2b6cb0] hover:bg-[#2b6cb0] hover:bg-opacity-20 p-1 rounded">
                      <Pencil size={14} />
                    </button>
                    <button className="text-[#e53e3e] hover:bg-[#e53e3e] hover:bg-opacity-20 p-1 rounded">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add shift button */}
            <button className="mt-2 text-[#718096] dark:text-[#94a3b8] hover:text-[#2b6cb0] hover:bg-[#f7fafc] dark:hover:bg-[#334155] p-1 rounded text-sm flex items-center justify-center">
              <Plus size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Export Dialog */}
      <Dialog.Root open={exportModalOpen} onOpenChange={setExportModalOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ffffff] dark:bg-[#1e293b] rounded-lg p-6 w-full max-w-sm shadow-lg">
            <Dialog.Title className="text-xl font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-4 flex items-center gap-2">
              <Download size={20} />
              Exporter le planning
            </Dialog.Title>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2 text-[#1a202c] dark:text-[#f1f5f9]">
                  Période
                </label>
                <select className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]">
                  <option>Semaine en cours</option>
                  <option>Mois en cours</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2 text-[#1a202c] dark:text-[#f1f5f9]">
                  Employé
                </label>
                <select className="w-full px-3 py-2 border border-[#e2e8f0] dark:border-[#334155] rounded-md bg-[#ffffff] dark:bg-[#0f172a] text-[#1a202c] dark:text-[#f1f5f9]">
                  <option>Tous les employés</option>
                  <option>Jean Martin</option>
                  <option>Marie Dupont</option>
                  <option>Pierre Dubois</option>
                </select>
              </div>

              <button
                onClick={handleExportExcel}
                className="w-full bg-[#38a169] hover:bg-[#2f855a] text-white px-4 py-3 rounded-md flex items-center justify-center gap-2"
              >
                <FileSpreadsheet size={20} />
                Télécharger Excel
              </button>

              <p className="text-xs text-[#718096] dark:text-[#94a3b8] text-center">
                Fichier Excel prêt à imprimer avec mise en page professionnelle
              </p>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* AI Dialog */}
      <Dialog.Root open={aiModalOpen} onOpenChange={setAiModalOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ffffff] dark:bg-[#1e293b] rounded-lg p-6 w-full max-w-[520px] max-h-[90vh] overflow-y-auto shadow-lg">
            <Dialog.Title className="text-xl font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-6 flex items-center gap-2">
              <Sparkles size={20} className="text-[#2b6cb0]" />
              IA Optimisation
            </Dialog.Title>

            {!aiAnalyzing && !aiResults && (
              <div className="text-center py-8">
                <p className="text-[#718096] dark:text-[#94a3b8] mb-6">
                  L'IA va analyser votre planning actuel et proposer des
                  optimisations pour réduire les coûts.
                </p>
                <button
                  onClick={handleAiAnalysis}
                  className="bg-[#2b6cb0] hover:bg-[#2c5282] text-white px-6 py-3 rounded-md"
                >
                  Lancer l'analyse
                </button>
              </div>
            )}

            {aiAnalyzing && (
              <div className="text-center py-12">
                <Loader2 className="animate-spin mx-auto mb-4 text-[#2b6cb0]" size={40} />
                <p className="text-[#718096] dark:text-[#94a3b8]">
                  Analyse en cours...
                </p>
              </div>
            )}

            {aiResults && (
              <div className="space-y-4">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-[#38a169] bg-opacity-10 border border-[#38a169] rounded-lg p-3 text-center">
                    <div className="text-xs text-[#38a169] mb-1">
                      Économie/sem
                    </div>
                    <div className="font-bold text-[#38a169] text-lg">120€</div>
                    <div className="text-[10px] text-[#38a169] mt-1">-6.5%</div>
                  </div>
                  <div className="bg-[#38a169] bg-opacity-10 border border-[#38a169] rounded-lg p-3 text-center">
                    <div className="text-xs text-[#38a169] mb-1">
                      Économie/mois
                    </div>
                    <div className="font-bold text-[#38a169] text-lg">480€</div>
                    <div className="text-[10px] text-[#38a169] mt-1">12h sup évitées</div>
                  </div>
                  <div className="bg-[#2b6cb0] bg-opacity-10 border border-[#2b6cb0] rounded-lg p-3 text-center">
                    <div className="text-xs text-[#2b6cb0] mb-1">
                      Masse nouvelle
                    </div>
                    <div className="font-bold text-[#2b6cb0] text-lg">1720€</div>
                    <div className="text-[10px] text-[#2b6cb0] mt-1">hebdo optimisé</div>
                  </div>
                </div>

                {/* Analysis */}
                <div className="bg-[#ed8936] bg-opacity-10 border border-[#ed8936] rounded-lg p-4">
                  <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-3">
                    🍽️ Analyse Le Quai - Narbonne
                  </div>
                  <div className="space-y-2 text-sm text-[#718096] dark:text-[#94a3b8]">
                    <p>
                      📍 <strong>Localisation:</strong> Restaurant sur les quais touristiques
                    </p>
                    <p>
                      ⏰ <strong>Services:</strong> Déjeuner (12h-14h30) et Dîner (19h-22h30)
                    </p>
                    <p>
                      👥 <strong>Personnel minimum requis:</strong> 1 chef + 1 serveur + 1 aide en cuisine (rush)
                    </p>
                    <p>
                      📊 <strong>Rush actuel:</strong> Sam-Dim (saison touristique)
                    </p>
                    <p className="text-[#ed8936] font-medium">
                      ⚠ Points d'attention: Week-end sous-staffé, heures sup évitables en semaine
                    </p>
                  </div>
                </div>

                {/* Problems */}
                <div>
                  <div className="font-bold text-[#e53e3e] mb-2">
                    Problèmes identifiés
                  </div>
                  <div className="space-y-2">
                    <div className="bg-[#e53e3e] bg-opacity-10 border border-[#e53e3e] rounded-lg p-3 text-sm text-[#1a202c] dark:text-[#f1f5f9]">
                      <span className="text-[#e53e3e]">⚠</span> <strong>Jean Martin:</strong> 12h sup/mois au-delà de son contrat 35h. Coût majoré de 50%
                    </div>
                    <div className="bg-[#e53e3e] bg-opacity-10 border border-[#e53e3e] rounded-lg p-3 text-sm text-[#1a202c] dark:text-[#f1f5f9]">
                      <span className="text-[#e53e3e]">⚠</span> <strong>Emma Moreau:</strong> 10h/sem alors que contrat permet 10-20h. Potentiel non exploité
                    </div>
                    <div className="bg-[#e53e3e] bg-opacity-10 border border-[#e53e3e] rounded-lg p-3 text-sm text-[#1a202c] dark:text-[#f1f5f9]">
                      <span className="text-[#e53e3e]">⚠</span> <strong>Samedi soir:</strong> Manque de personnel pendant rush touristique (1 serveur seulement)
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div>
                  <div className="font-bold text-[#2b6cb0] mb-2">
                    Actions recommandées
                  </div>
                  <div className="space-y-3">
                    <div className="border-l-4 border-[#e53e3e] bg-[#ffffff] dark:bg-[#0f172a] p-3 rounded">
                      <div className="text-xs text-[#e53e3e] font-bold mb-1">
                        HAUTE PRIORITÉ
                      </div>
                      <div className="font-bold text-sm text-[#1a202c] dark:text-[#f1f5f9] mb-1">
                        Redistribuer heures Jean Martin → Emma Moreau
                      </div>
                      <div className="text-xs text-[#718096] dark:text-[#94a3b8] mb-1">
                        Jean: -4h sup/sem · Emma: +4h normales/sem
                      </div>
                      <div className="text-xs italic text-[#718096] dark:text-[#94a3b8] mb-1">
                        Jean reste à 35h (contrat respecté), Emma passe de 10h à 14h
                      </div>
                      <div className="text-xs text-[#38a169] font-bold">
                        💰 Économie: 64€/sem (heures sup 22€ → normales 12€)
                      </div>
                    </div>

                    <div className="border-l-4 border-[#e53e3e] bg-[#ffffff] dark:bg-[#0f172a] p-3 rounded">
                      <div className="text-xs text-[#e53e3e] font-bold mb-1">
                        HAUTE PRIORITÉ
                      </div>
                      <div className="font-bold text-sm text-[#1a202c] dark:text-[#f1f5f9] mb-1">
                        Renforcer samedi soir (rush touristique)
                      </div>
                      <div className="text-xs text-[#718096] dark:text-[#94a3b8] mb-1">
                        Ajouter Sophie Bernard: 18:00-23:00 (5h)
                      </div>
                      <div className="text-xs italic text-[#718096] dark:text-[#94a3b8] mb-1">
                        Service fluide pendant affluence quais. Reste dans contrat 20h/sem
                      </div>
                      <div className="text-xs text-[#2b6cb0] font-bold">
                        ⚡ Impact: Meilleur service client + réduction stress équipe
                      </div>
                    </div>

                    <div className="border-l-4 border-[#ed8936] bg-[#ffffff] dark:bg-[#0f172a] p-3 rounded">
                      <div className="text-xs text-[#ed8936] font-bold mb-1">
                        MOYENNE PRIORITÉ
                      </div>
                      <div className="font-bold text-sm text-[#1a202c] dark:text-[#f1f5f9] mb-1">
                        Optimiser mardi (service faible)
                      </div>
                      <div className="text-xs text-[#718096] dark:text-[#94a3b8] mb-1">
                        Pierre: 9:00-17:00 → 11:00-19:00 (même durée, horaires ajustés)
                      </div>
                      <div className="text-xs italic text-[#718096] dark:text-[#94a3b8] mb-1">
                        Concentrer présence sur heures de service réel
                      </div>
                      <div className="text-xs text-[#38a169] font-bold">
                        💰 Économie: 24€/sem (réduction préparation hors service)
                      </div>
                    </div>

                    <div className="border-l-4 border-[#2b6cb0] bg-[#ffffff] dark:bg-[#0f172a] p-3 rounded">
                      <div className="text-xs text-[#2b6cb0] font-bold mb-1">
                        BASSE PRIORITÉ
                      </div>
                      <div className="font-bold text-sm text-[#1a202c] dark:text-[#f1f5f9] mb-1">
                        Étendre contrat Emma (proposition)
                      </div>
                      <div className="text-xs text-[#718096] dark:text-[#94a3b8] mb-1">
                        Passer de 10h à 16h/sem (accord nécessaire)
                      </div>
                      <div className="text-xs italic text-[#718096] dark:text-[#94a3b8] mb-1">
                        Flexibilité accrue pour couvrir absences/rush
                      </div>
                      <div className="text-xs text-[#38a169] font-bold">
                        💰 Impact long terme: Éviter futures heures sup en pic
                      </div>
                    </div>
                  </div>
                </div>

                {/* Optimized planning */}
                <div>
                  <div className="font-bold text-[#38a169] mb-2">
                    Planning optimisé proposé (semaine type)
                  </div>
                  <div className="bg-[#f7fafc] dark:bg-[#334155] rounded-lg p-3 max-h-[250px] overflow-y-auto text-sm space-y-3">
                    <div>
                      <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-1 flex items-center gap-2">
                        Lun <span className="text-xs font-normal text-[#718096] dark:text-[#94a3b8]">(service moyen)</span>
                      </div>
                      <ul className="text-[#718096] dark:text-[#94a3b8] ml-4 list-disc text-xs space-y-1">
                        <li>Jean Martin (Chef): 10:00-18:00 · 8h</li>
                        <li>Marie Dupont (Serveuse): 11:30-20:00 · 8.5h</li>
                        <li>Emma Moreau (Plonge): 12:00-15:00 + 18:00-21:00 · 6h</li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-1 flex items-center gap-2">
                        Mar <span className="text-xs font-normal text-[#718096] dark:text-[#94a3b8]">(service faible)</span>
                      </div>
                      <ul className="text-[#718096] dark:text-[#94a3b8] ml-4 list-disc text-xs space-y-1">
                        <li>Pierre Dubois (Commis): 11:00-19:00 · 8h <span className="text-[#38a169]">✓ ajusté</span></li>
                        <li>Sophie Bernard (Serveuse): 12:00-17:00 · 5h</li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-1 flex items-center gap-2">
                        Mer <span className="text-xs font-normal text-[#718096] dark:text-[#94a3b8]">(service moyen)</span>
                      </div>
                      <ul className="text-[#718096] dark:text-[#94a3b8] ml-4 list-disc text-xs space-y-1">
                        <li>Jean Martin (Chef): 10:00-18:00 · 8h</li>
                        <li>Sophie Bernard (Serveuse): 11:00-19:00 · 8h</li>
                        <li>Luc Petit (Bar): 15:00-23:00 · 8h</li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-1 flex items-center gap-2">
                        Jeu <span className="text-xs font-normal text-[#718096] dark:text-[#94a3b8]">(pré-rush)</span>
                      </div>
                      <ul className="text-[#718096] dark:text-[#94a3b8] ml-4 list-disc text-xs space-y-1">
                        <li>Jean Martin (Chef): 10:00-18:00 · 8h</li>
                        <li>Pierre Dubois (Commis): 10:00-18:00 · 8h</li>
                        <li>Marie Dupont (Serveuse): 11:30-20:30 · 9h</li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-1 flex items-center gap-2">
                        Ven <span className="text-xs font-normal text-[#718096] dark:text-[#94a3b8]">(rush début week-end)</span>
                      </div>
                      <ul className="text-[#718096] dark:text-[#94a3b8] ml-4 list-disc text-xs space-y-1">
                        <li>Jean Martin (Chef): 10:00-18:00 · 8h</li>
                        <li>Marie Dupont (Serveuse): 11:30-21:00 · 9.5h</li>
                        <li>Luc Petit (Bar): 16:00-00:00 · 8h</li>
                        <li>Emma Moreau (Plonge): 12:00-15:00 + 19:00-23:00 · 7h <span className="text-[#38a169]">✓ ajouté</span></li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-1 flex items-center gap-2">
                        Sam <span className="text-xs font-normal text-[#ed8936]">(RUSH TOURISTIQUE)</span>
                      </div>
                      <ul className="text-[#718096] dark:text-[#94a3b8] ml-4 list-disc text-xs space-y-1">
                        <li>Jean Martin (Chef): 10:00-15:00 + 18:00-23:00 · 10h <span className="text-[#38a169]">✓ 2h normales au lieu sup</span></li>
                        <li>Pierre Dubois (Commis): 09:30-14:30 + 18:00-23:00 · 10h</li>
                        <li>Marie Dupont (Serveuse): 11:00-15:00 + 18:30-00:00 · 9.5h</li>
                        <li>Sophie Bernard (Serveuse): 18:00-23:00 · 5h <span className="text-[#2b6cb0]">✓ AJOUT renfort</span></li>
                        <li>Luc Petit (Bar): 16:00-00:00 · 8h</li>
                        <li>Emma Moreau (Plonge): 12:00-15:00 + 19:00-00:00 · 8h</li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9] mb-1 flex items-center gap-2">
                        Dim <span className="text-xs font-normal text-[#718096] dark:text-[#94a3b8]">(brunch + service léger)</span>
                      </div>
                      <ul className="text-[#718096] dark:text-[#94a3b8] ml-4 list-disc text-xs space-y-1">
                        <li>Jean Martin (Chef): 09:00-15:00 · 6h</li>
                        <li>Sophie Bernard (Serveuse): 10:00-16:00 · 6h</li>
                        <li>Emma Moreau (Plonge): 11:00-15:00 · 4h</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <div className="bg-[#38a169] bg-opacity-10 border border-[#38a169] rounded-lg p-4 space-y-2">
                  <div className="font-bold text-[#38a169] text-sm mb-2">
                    ✅ Résumé de l'optimisation
                  </div>
                  <div className="text-xs text-[#1a202c] dark:text-[#f1f5f9] space-y-1">
                    <p>• <strong>Tous les contrats respectés:</strong> Heures contractuelles maintenues pour chacun</p>
                    <p>• <strong>Heures sup réduites:</strong> -12h/mois (Jean passe en normal, Emma absorbe le surplus)</p>
                    <p>• <strong>Service renforcé:</strong> +1 serveur samedi soir pendant affluence touristique</p>
                    <p>• <strong>Équilibre charge:</strong> Emma mieux utilisée (10h→14h/sem dans limite contrat)</p>
                    <p>• <strong>Économie nette:</strong> 120€/sem soit 480€/mois sans compromettre la qualité</p>
                  </div>
                </div>

                <button
                  onClick={handleNewAnalysis}
                  className="w-full border border-[#e2e8f0] dark:border-[#334155] text-[#1a202c] dark:text-[#f1f5f9] hover:bg-[#f7fafc] dark:hover:bg-[#334155] px-4 py-2 rounded-md"
                >
                  Nouvelle analyse
                </button>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
