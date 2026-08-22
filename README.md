# ATMA Engineering Execution Explorer ⚡

The **ATMA Engineering Execution Explorer** is an interactive, forensic viewer into the **ATMA Deterministic Hardware Compiler**. It visualizes the step-by-step mathematical transformation of high-level human intent into a physics-validated, supply-chain verified, and cryptographically frozen Electric Vehicle Bill of Materials (BOM).

---

## 🚀 Quick Start Guide (Run Locally)

Follow these simple steps to clone and run the viewer on your local machine:

### 1. Prerequisites
* **Node.js**: Version `18.x` or higher (Recommended: `Node 20+ LTS`)
* **Package Manager**: `npm` (bundled with Node), `pnpm`, or `yarn`

### 2. Clone the Repository
```bash
git clone https://github.com/Rsk1976/Viewer.git
cd Viewer
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start Development Server
```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser. The page will hot-reload automatically as you edit components or scenario data.

---

## 🛠️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server on `http://0.0.0.0:3000` (LAN accessible). |
| `npm run build` | Compiles the optimized production build with full TypeScript checking. |
| `npm run start` | Serves the production build locally. |
| `npm run lint` | Runs ESLint to check for syntax and style issues. |

---

## 📁 Repository Structure

```
Viewer/
├── app/                                # Next.js App Router root
│   ├── globals.css                     # Global styles, dark theme, and Tailwind v4 config
│   ├── layout.tsx                      # Root HTML layout and font configurations
│   └── page.tsx                        # Master 3-Column layout stitching all stages together
│
├── components/                         # Modular React engineering components
│   ├── MasterArchitecturePipeline.tsx  # Hero 5-node pipeline with animated signal lines
│   ├── ExecutionSpine.tsx              # Sticky left navigation tracking active scroll stage
│   ├── L6ToL5Handoff.tsx               # NLP intent parser and Pydantic field map
│   ├── L5OrchestratorView.tsx          # 22-submodule engine orchestrator view
│   ├── ConstantsMap.tsx                # Verified parametric constants grid (Bosch, etc.)
│   ├── MassConvergence.tsx             # 3-step mass loop resolving the Chicken-and-Egg paradox
│   ├── MotorPhysicsSection.tsx         # Motor forces, tractive power, and peak sizing cards
│   ├── BatteryWaterfall.tsx            # Battery capacity, effective energy, and DOD cards
│   ├── ControllerAndThermal.tsx        # MCU tier selection and Class F thermal margin
│   ├── VehicleDynamicsMatrix.tsx       # CMVR braking distance and load transfer cards
│   ├── ComponentSection.tsx            # Neo4j Cypher query terminal and BOM selection
│   ├── SDKSection.tsx                  # 1D tractive load trace and Docker PyBaMM terminal
│   ├── SimulationSection.tsx           # 8-part V&V matrix (Theory vs. Simulated Reality)
│   ├── EngineeringVerdict.tsx          # CP-01 frozen release gate and SHA-256 hash manifest
│   ├── ForensicFormulaCard.tsx         # Reusable KaTeX formula and unit derivation card
│   ├── SourceCodeCard.tsx              # Reusable file provenance and function link card
│   └── EvidenceBadge.tsx               # Reusable status badges (PASS, VERIFIED, ACTUAL, etc.)
│
├── data/                               # Master Simulation & Scenario Data
│   └── scenario.ts                     # Single Source of Truth: formulas, inputs, outputs, BOM
│
├── docs/                               # Forensic Technical Documentation Suite
│   ├── 00_MASTER_ARCHITECTURE_AND_FLOW.md
│   ├── 01_L6_INTENT_TO_L5_HANDOFF.md
│   ├── 02_L5_ORCHESTRATOR_CONSTANTS_AND_MASS_CONVERGENCE.md
│   ├── 03_L5_PHYSICS_FORENSIC_FORMULAS.md
│   ├── 04_L4_GRAPH_RESOLUTION_AND_L3_SCORING.md
│   ├── 05_L2_DYNAMIC_SIMULATION_AND_SDKS.md
│   ├── 06_VV_VERIFICATION_MATRIX_AND_CP01_RELEASE.md
│   ├── 07_COMPLETE_VIEWER_REFERENCE_MANUAL.md
│   └── presentation_script.md
│
├── package.json                        # Project dependencies and run scripts
├── tsconfig.json                       # TypeScript compiler configuration
└── next.config.ts                      # Next.js configuration
```

---

## 👥 How Teammates Can Update Their Parts

The viewer is designed with modular isolation so team members can independently edit their respective domain modules:

### 1. Updating Scenario Data, Formulas, or Numbers
Edit [`data/scenario.ts`](./data/scenario.ts). This file drives all numerical values, inputs, substitutions, units, V&V table rows, and component candidates.

### 2. Modifying a Specific Engineering Stage UI
* **Operator Intent (L6):** Edit [`components/L6ToL5Handoff.tsx`](./components/L6ToL5Handoff.tsx)
* **Physics & Mass Convergence (L5):** Edit [`components/MassConvergence.tsx`](./components/MassConvergence.tsx), [`components/MotorPhysicsSection.tsx`](./components/MotorPhysicsSection.tsx), or [`components/BatteryWaterfall.tsx`](./components/BatteryWaterfall.tsx)
* **Catalogue & BOM Selection (L4/L3):** Edit [`components/ComponentSection.tsx`](./components/ComponentSection.tsx)
* **Simulation & PyBaMM SDK (L2):** Edit [`components/SDKSection.tsx`](./components/SDKSection.tsx)
* **V&V Verification Matrix:** Edit [`components/SimulationSection.tsx`](./components/SimulationSection.tsx)
* **Release & Hash Gate:** Edit [`components/EngineeringVerdict.tsx`](./components/EngineeringVerdict.tsx)

### 3. Modifying Styling and Layout
* **Master Layout:** Edit [`app/page.tsx`](./app/page.tsx)
* **Theme & Colors:** Edit [`app/globals.css`](./app/globals.css)

---

## 🌐 Sharing Across Your Team Network

### Option A: Direct Local Wi-Fi / LAN Access
Because `npm run dev` binds to `0.0.0.0:3000`, anyone on the **same Wi-Fi or office network** can open the viewer on their device:
```
http://<YOUR_LOCAL_IP>:3000
```
*(Example: `http://192.168.68.28:3000`)*

### Option B: VS Code Built-In Port Forwarding
1. Open the **PORTS** tab in the bottom panel of VS Code.
2. Ensure port `3000` is forwarded (or click **Forward a Port** $\rightarrow$ type `3000`).
3. Right-click on port `3000` $\rightarrow$ **Port Visibility** $\rightarrow$ change to **Public**.
4. Click **Copy Forwarded Address** and send the URL to your teammates.

---

## 📚 Technical Documentation Suite

For exhaustive mathematical derivations and compiler architecture notes, see the [`docs/`](./docs) folder:
* [**00. Master Architecture & Flow**](./docs/00_MASTER_ARCHITECTURE_AND_FLOW.md)
* [**01. L6 Intent to L5 Handoff**](./docs/01_L6_INTENT_TO_L5_HANDOFF.md)
* [**02. L5 Orchestrator & Mass Convergence**](./docs/02_L5_ORCHESTRATOR_CONSTANTS_AND_MASS_CONVERGENCE.md)
* [**03. Forensic Physics Formulas**](./docs/03_L5_PHYSICS_FORENSIC_FORMULAS.md)
* [**04. L4 Graph Resolution & L3 Scoring**](./docs/04_L4_GRAPH_RESOLUTION_AND_L3_SCORING.md)
* [**05. L2 Dynamic Simulation & PyBaMM SDK**](./docs/05_L2_DYNAMIC_SIMULATION_AND_SDKS.md)
* [**06. V&V Matrix & CP-01 Release Gate**](./docs/06_VV_VERIFICATION_MATRIX_AND_CP01_RELEASE.md)
* [**07. Complete Reference Manual & Dictionary**](./docs/07_COMPLETE_VIEWER_REFERENCE_MANUAL.md)
* [**Presentation Script**](./docs/presentation_script.md)

---

## 📄 License
Internal Proprietary — ATMA Platform Engineering Team.
