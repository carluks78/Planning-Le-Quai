Design a complete French restaurant staff management web application called "Le Quai Planning" 
with a professional dark/light theme toggle. The app has 5 pages with a sticky top navigation bar.

=== GLOBAL LAYOUT ===
- Sticky header (height 56px) with: hamburger menu (mobile), app name "🍽️ Le Quai Planning" (bold, left), 
  horizontal nav links centered (Dashboard, Employés, Planning, Congés, Paie), 
  dark/light theme toggle button (sun/moon icon, right)
- Mobile: collapsible vertical nav below header
- Max content width: 1280px, centered, padding 16px
- Font: Inter. Colors: primary blue #2b6cb0, success green #38a169, warning orange #ed8936, danger red #e53e3e
- Cards with subtle border, light shadow, rounded-lg (8px)

=== PAGE 1 — DASHBOARD ===
Title: "🍽️ Le Quai Planning" (h1, bold, 24px)

Alert banner (yellow, full width, rounded): 
"⚠ 2 demande(s) de congé en attente d'approbation"

4 stat cards in a 2x2 grid (mobile) / 4 columns (desktop):
- Card 1: "Employés actifs" | value "6" | icon Users | blue
- Card 2: "Heures/semaine" | value "142.5h" | icon Clock | green
- Card 3: "Masse salariale" | value "1 840€" | subtitle "Cette semaine" | icon DollarSign | orange
- Card 4: "Absents auj." | value "1" | subtitle "En congé" | icon Umbrella | red

Row with 2 cards side by side:
- LEFT Card "Heures travaillées (7 jours)": vertical bar chart, 7 bars (Lun→Dim), 
  bars in primary blue, rounded tops, x-axis day labels, y-axis hours
- RIGHT Card "Résumé global": 2x2 grid of mini stat boxes (muted background):
  "Heures semaine / 142.5h", "Heures mois / 521h", "Masse semaine / 1840€", "Masse mois / 6720€"

Full-width Card "Heures par employé": table with columns:
Employé | Semaine | H.Sup sem. | Mois | H.Sup mois
Rows: 6 employees with data, orange color for overtime columns
Last row bold "TOTAL" with muted background

=== PAGE 2 — EMPLOYÉS ===
Title "Employés" (h1) + button "＋ Nouvel employé" (primary blue, top right)

Responsive grid (2 cols mobile, 3 cols desktop) of employee cards:
Each card contains:
- Name (bold, 16px) + Role badge (blue pill)
- "Actif" green badge (top right)
- Row: icon Euro + "15€/h normal · 22€/h sup"
- Row: icon Clock + "35h/sem contractuelles"
- 2 buttons bottom row: "Modifier" (outline) | "Supprimer" (red ghost)

Modal "Nouvel employé" / "Modifier employé":
Form fields: Nom complet (text), Poste (text), Taux horaire normal €, Taux heures sup €, 
Heures contractuelles/sem, toggle "Employé actif"
Buttons: Annuler (outline) | Créer/Modifier (primary)

=== PAGE 3 — PLANNING ===
Title "Planning" (h1) + 4 buttons top right:
"Exporter" (outline, Download icon) | "IA" (outline, Sparkles icon) | 
"Dupliquer" (outline, Copy icon) | "＋ Shift" (primary, Plus icon)

Week navigation bar (centered):
← ChevronLeft | "2 Juin — 8 Juin 2025" (bold) | ChevronRight →

7-column calendar grid (Mon→Sun):
Each day column = Card with:
- Header: short day name (small, muted) + day number (larger, bold if today, today has blue ring)
- Today column has a blue ring border (ring-2 ring-primary)
- Inside each card: small shift chips (blue background 10% opacity):
  - Employee name (bold, truncated) + time range (muted, small)
  - On hover: pencil + trash icons appear
- Small "＋" ghost button at bottom of each day card

Export Dialog (small modal):
Title "Exporter le planning" with Download icon
- Select "Période": options "Semaine en cours" / "Mois en cours"
- Select "Employé": options "Tous les employés" + employee list
- Button "Télécharger Excel" (full width, green, FileSpreadsheet icon)
- Note: "Fichier Excel prêt à imprimer avec mise en page professionnelle"

AI Dialog (large modal, max-width 520px, scrollable):
Title "IA Optimisation" with Sparkles icon
Initial state: text + "Lancer l'analyse" button (centered)
Loading state: spinning Loader2 icon + "Analyse en cours..."
Results state (vertical stack):
  - 3 stat cards row: "Économie/sem 120€" (green) | "Économie/mois 480€" (green) | "Nouveau coût 1720€" (blue)
  - Orange box "🍽️ Analyse Restaurant": Rush coverage text, Vs historique text, "⚠ Jours à risque: Samedi"
  - Red section "Problèmes identifiés": list of items with ⚠ icon, red bg
  - Blue section "Actions à faire": cards with colored left border (red=haute, yellow=moyenne, blue=faible priority),
    shows: priority label, action title, employee name, current schedule → new schedule, reason italic, 💰 savings
  - Green section "Planning optimisé proposé": scrollable list, each day shows day name + shift list with bullets
  - Muted box: summary text
  - "Nouvelle analyse" outline button (full width)

Shift Form Modal:
Title "Nouveau shift" / "Modifier shift"
Fields: Employé (select), Date (date input)
"Créneaux horaires" section with "＋ Ajouter" button:
  - Time range row: [HH:MM input] "à" [HH:MM input] [trash icon button]
  - Multiple slots possible
2-column grid: "Taux horaire (€)" | "Taux sup (€)" (both number inputs with placeholder)
"Heures supplémentaires" number input
"Notes" textarea (2 rows)
Buttons: Annuler | Créer/Modifier

=== PAGE 4 — CONGÉS ===
Title "🌂 Gestion des Congés" (h1 with Umbrella icon) + "＋ Nouvelle demande" button (top right)

Yellow alert: "⏳ 2 demande(s) en attente d'approbation"
Blue info bar: "🌂 Absents aujourd'hui : Marie Dupont"

4-tab navigation: "En attente (2)" | "Approuvés (5)" | "Refusés (1)" | "Soldes"

Tab "En attente" — list of leave request cards:
Each card:
- Employee name (bold) + type badge (blue pill "Congé payé") + status badge (yellow "En attente")
- Date range: "01/06/2025 → 05/06/2025 · 5 jour(s)"
- Italic reason text in quotes
- Buttons: "✓ Décider" (green outline) | ✕ (red ghost)

Tab "Soldes" — responsive 2-column card grid:
Each employee card:
- Name (bold) + Role (small muted)
- Progress bars for each leave type:
  "Congé payé  |  12/25j  ·  13j restants (green bold)"
  thin progress bar (primary color fill)
  "RTT  |  4/12j  ·  8j restants"
  "Formation  |  0/5j  ·  5j restants"
- "⏳ 1 demande(s) en attente" (yellow small text, if applicable)

Decision Manager Modal:
Title "Décision manager"
Gray summary box: employee name, leave type, date range, italic reason
"Commentaire (optionnel)" textarea
2 buttons: "✓ Approuver" (green full) | "✕ Refuser" (red destructive)

New Leave Request Modal:
Fields: Employé (select), Type de congé (select with options: Congé payé/Maladie/Sans solde/RTT/Formation/Autre),
Date début (date), Date fin (date) in 2-column grid
Auto-calculated text: "= 5 jour(s) ouvré(s)"
Motif textarea (optional)
Buttons: Annuler | Soumettre

=== PAGE 5 — PAIE ===
Title "Paie" (h1)

Date range filter row: "De" date input + "À" date input + "Ce mois" button (outline)

4 stat cards (2x2 / 4col):
- "Masse salariale" | "6 720€" | DollarSign | orange
- "Heures normales" | "521h" | Clock | blue  
- "Heures sup" | "18h" | TrendingUp | red
- "Coût heures sup" | "396€" | TrendingUp | warning

Full-width card "Détail par employé": data table
Columns: Employé | Poste | H.normales | H.sup | Taux/h | Coût normal | Coût sup | TOTAL
6 employee rows + bold TOTAL row with muted background
Overtime cost column in orange

=== DESIGN TOKENS ===
Light mode: bg #ffffff, card #ffffff with border #e2e8f0, text #1a202c, muted #718096
Dark mode: bg #0f172a, card #1e293b with border #334155, text #f1f5f9, muted #94a3b8
Primary: #2b6cb0 | Success: #38a169 | Warning: #ed8936 | Danger: #e53e3e
Border radius: 8px (cards), 6px (buttons/inputs), 9999px (badges/pills)
Shadow: 0 1px 3px rgba(0,0,0,0.1)
Spacing: 16px page padding, 16px card gap, 12px inner card padding