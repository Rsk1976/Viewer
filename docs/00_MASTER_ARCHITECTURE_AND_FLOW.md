# ATMA Compiler: Master Architecture & Pipeline Flow

## 1. Executive Overview

The **ATMA Engineering Execution Explorer** is a deterministic hardware compilation engine for electric vehicles. It transforms high-level, unstructured operator intent (natural language) into a mathematically verified, physically realizable, and cryptographically frozen Bill of Materials (BOM).

Unlike traditional automotive CAD/CAE workflows that rely on iterative human guesswork, heuristic spreadsheets, and disconnected simulation tools, the ATMA compiler operates as a **strict, uni-directional, multi-layer state machine**. Data flows strictly from left to right through 5 formal engineering layers:

$$\text{L6 (Intent)} \longrightarrow \text{L5 (PhysicsIR)} \longrightarrow \text{L4 (Graph Resolution)} \longrightarrow \text{L3 (Scorer)} \longrightarrow \text{L2 (Dynamic V\&V)} \longrightarrow \text{CP-01 (Release)}$$

```mermaid
graph LR
    L6[L6: Human Intent<br/>Fuzzy NLP Request] --> L5[L5: PhysicsIR<br/>Mathematical Envelope]
    L5 --> L4[L4: Graph Library<br/>Neo4j Cypher Filter]
    L4 --> L3[L3: Scorer<br/>Thermal Permutation]
    L3 --> L2[L2: V&V Simulation<br/>Dockerized PyBaMM SDK]
    L2 --> CP01[CP-01 Frozen<br/>Deterministic Artifact]

    style L6 fill:#0a0f1c,stroke:#2f80ed,stroke-width:2px,color:#2f80ed
    style L5 fill:#0a0f1c,stroke:#2f80ed,stroke-width:2px,color:#2f80ed
    style L4 fill:#0a0f1c,stroke:#eb5757,stroke-width:2px,color:#eb5757
    style L3 fill:#0a0f1c,stroke:#ffbd2e,stroke-width:2px,color:#ffbd2e
    style L2 fill:#0a0f1c,stroke:#27ae60,stroke-width:2px,color:#27ae60
    style CP01 fill:#0a0f1c,stroke:#27ae60,stroke-width:3px,color:#27ae60
```

---

## 2. The 3-Column Forensic Layout Architecture

The Internal Engineering Viewer is architected around a **3-column forensic split** designed to guarantee transparency, mathematical provenance, and absolute traceability for every single calculated number:

```
+-------------------+------------------------------------------+-------------------------------------+
| 1. EXECUTION      | 2. MATHEMATICAL DERIVATION &             | 3. FORENSIC EVIDENCE &              |
|    SPINE          |    EXECUTION GRAPH                       |    TRACEABILITY SIDEBAR             |
| (Sticky Left Nav) | (Center Flow: Calculations & Flowcharts) | (Right Rail: Code, Files, Sources)  |
+-------------------+------------------------------------------+-------------------------------------+
```

### Column 1: The Execution Spine (Fixed Left Nav)
* **File:** `ExecutionSpine.tsx`
* **Role:** Tracks live scroll state and maps current execution stage across the 4 major stages:
  1. `L6 HUMAN INTENT` (Domain, Subtype, Mission Constraints)
  2. `L5 PHYSICS` (Energy, Power, Dynamics, Thermal Bounds)
  3. `L4/L3 COMPONENTS & PERMUTATION` (Graph Query, Scorer, BOM Selection)
  4. `L2 SIMULATION` (Dynamic 1D V&V, PyBaMM SDK Handoff)

### Column 2: Mathematical Derivation & Execution Graph (Center)
* **Files:** `L6ToL5Handoff.tsx`, `L5OrchestratorView.tsx`, `ConstantsMap.tsx`, `MassConvergence.tsx`, `MotorPhysicsSection.tsx`, `BatteryWaterfall.tsx`, `ControllerAndThermal.tsx`, `VehicleDynamicsMatrix.tsx`, `ComponentSection.tsx`, `SDKSection.tsx`, `SimulationSection.tsx`, `EngineeringVerdict.tsx`
* **Role:** Displays explicit mathematical formulas (rendered in $\LaTeX$ via KaTeX), numerical substitutions, input parameters, unit derivations, step-by-step waterfalls, and terminal logs.

### Column 3: Forensic Evidence & Traceability Sidebar (Right Rail)
* **Files:** `ForensicFormulaCard.tsx`, `SourceCodeCard.tsx`, `EvidenceBadge.tsx`
* **Role:** Displays immutable source code locations (`backend/app/...`), Python function signatures, validation badges (`VERIFIED`, `ACTUAL`, `DERIVED`, `LOOKUP`), unit consistency verification, and regulatory/standard citations (e.g., Bosch, CMVR, Pyrhonen, IEC 60034).

---

## 3. End-to-End Execution Flow Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Operator as Operator (Human / OEM)
    participant L6 as L6 Node (needs.py / domain_classifier.py)
    participant L5 as L5 Engine (engine.py / compute_ir)
    participant Mass as Mass Convergence Loop
    participant L4 as L4 Graph (selector.py / Neo4j)
    participant L3 as L3 Scorer (scorer.py)
    participant L2_1D as L2 1D Physics (vehicle_model.py)
    participant L2_PyBaMM as L2 Battery SDK (Docker PyBaMM)
    participant Gate as CP-01 Gate (pkg_frz_005_gate.py)

    Operator->>L6: Natural Language Mission Prompt
    Note over L6: Pydantic Schema Extraction (No calculations)
    L6->>L5: Typed L6PhysicsInput Contract
    Note over L5: Load Parametric Constants (CONSTANTS.PY)
    L5->>Mass: Run Mass Convergence Loop (3 Iterations)
    Mass-->>L5: Final GVW = 152.95 kg
    Note over L5: Compute Road Load, Motor Power, Battery Capacity, Thermal Margin
    L5->>L4: PhysicsIR (P_peak >= 1.09kW, V_tier=36V/48V, E_eff >= 1.06kWh)
    Note over L4: Execute Cypher Query on Neo4j Component Graph
    L4->>L3: Surviving Candidates (M1 Motor, B1 Battery, C1 Controller)
    Note over L3: Thermal Resistance Check (R_th_kpw) & Permutation Scoring
    L3->>L2_1D: Selected BOM (M1 + B1 + C1)
    Note over L2_1D: 1Hz Longitudinal Simulation (City Cycle 3% Grade)
    L2_1D->>L2_PyBaMM: Dynamic C-Rate Demand Profile
    Note over L2_PyBaMM: Transient Docker Container (SPM 3600 Timesteps)
    L2_PyBaMM-->>L2_1D: Pack SOC, Terminal Voltage, Current, Thermal Bounds
    L2_1D->>Gate: V&V Matrix Results (Theory vs Reality)
    Note over Gate: Cryptographic SHA-256 Hashing & Verification
    Gate-->>Operator: CP-01 Frozen BOM Manifest Artifact (100% Reproducible)
```

---

## 4. Architectural Invariants & Guarantee Rules

1. **Zero Hallucination / Evidence Before Opinion:**
   No calculation is performed without a registered parametric constant and an exact Python function reference. Heuristic assumptions are banned.
2. **Schema-Enforced Boundaries:**
   Natural language parsing in L6 produces only structured types (`L6PhysicsInput`). No mathematical operations occur inside L6.
3. **Deterministic Mass Convergence:**
   Vehicle mass is never guessed statically; it must satisfy the fixed-point convergence criterion $\Delta m < 0.5\text{ kg}$.
4. **Graph-Enforced Compatibility:**
   Physical parts are not chosen via heuristic table matching. They are queried over a directed Neo4j graph checking mechanical fit (`-[:FITS]->`), electrical rating (`-[:POWERS]->`), and voltage tier reconciliation.
5. **Physical Torture-Testing (Dynamic V&V):**
   A component configuration is not certified simply because static math passes. It must survive dynamic electrochemical simulation (PyBaMM SPM) under simulated road load profiles inside an isolated, transient Docker container.
6. **Cryptographic Release Artifact:**
   The output is sealed with a deterministic SHA-256 hash of the complete design specification, constant version, and BOM manifest.
