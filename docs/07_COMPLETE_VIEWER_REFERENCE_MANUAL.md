# ATMA Engineering Viewer: Complete Reference Manual

## 1. Directory & Component Mapping Reference

| Frontend Component | Source Path | Engineering Stage | Core Responsibility |
|---|---|---|---|
| `MasterArchitecturePipeline.tsx` | `internal-engineering-view/components/` | Pipeline Header | Interactive 5-stage pipeline node visualizer with animated electron transfer lines. |
| `ExecutionSpine.tsx` | `internal-engineering-view/components/` | Global Nav | Sticky left-rail stage progression tracker with active scroll observer. |
| `L6ToL5Handoff.tsx` | `internal-engineering-view/components/` | L6 $\rightarrow$ L5 | NLP intent display, domain classification, Pydantic field map table, and zero-calculation rule. |
| `L5OrchestratorView.tsx` | `internal-engineering-view/components/` | L5 | Orchestrator pipeline view showing `engine.py::compute_ir()` orchestrating 22 submodules. |
| `ConstantsMap.tsx` | `internal-engineering-view/components/` | L5 Constants | Parametric constants grid ($C_{rr}, g, \rho, \eta_{drive}, K_{peak}, K_{regen}$) with citations. |
| `MassConvergence.tsx` | `internal-engineering-view/components/` | L5 Fixed-Point | Animated 3-step mass loop, $\Delta m$ iteration logs ($12.4\text{kg} \rightarrow 2.1\text{kg} \rightarrow 0.2\text{kg}$), and final $152.95\text{kg}$ convergence. |
| `MotorPhysicsSection.tsx` | `internal-engineering-view/components/` | L5 Motor | Forensic Formula cards for $F_{Ro}, F_{St}, F_L, F_W, P_W, P_{peak}$ and bypassed PMSM equations. |
| `BatteryWaterfall.tsx` | `internal-engineering-view/components/` | L5 Battery | Forensic Formula cards for $E_{usable}, E_{eff}, E_{gross}$ and bypassed Peukert equations. |
| `ControllerAndThermal.tsx` | `internal-engineering-view/components/` | L5 Electrical/Thermal | MCU tier selection (36V Tier 1) and Class F insulation margin ($65.7^\circ\text{C}$). |
| `VehicleDynamicsMatrix.tsx` | `internal-engineering-view/components/` | L5 Dynamics | CMVR braking distance ($3.07\text{m}$) and dynamic load transfer ($96.0\text{N}$). |
| `ComponentSection.tsx` | `internal-engineering-view/components/` | L4 / L3 | Neo4j Cypher query terminal, candidate tables, BOM selection ($M1+B1+C1$), and voltage reconciliation. |
| `SDKSection.tsx` | `internal-engineering-view/components/` | L2 Dynamic | 1D tractive force pipeline, Dockerized PyBaMM execution terminal, and SPM electrochemistry cards. |
| `SimulationSection.tsx` | `internal-engineering-view/components/` | L2 V&V Matrix | Complete 8-part Verification and Validation table comparing theoretical requirements against simulated realities. |
| `EngineeringVerdict.tsx` | `internal-engineering-view/components/` | Release Gate | Final certification banner, release artifacts (`bom_manifest.json`), compiler SHA-256 hash, and CP-01 frozen stamp. |
| `ForensicFormulaCard.tsx` | `internal-engineering-view/components/` | Reusable Math Card | KaTeX formula renderer, variable substitution, unit derivations, validation status, and omission reason box. |
| `SourceCodeCard.tsx` | `internal-engineering-view/components/` | Reusable Evidence | Clickable file link and Python function provenance card. |
| `EvidenceBadge.tsx` | `internal-engineering-view/components/` | Reusable Badge | Status badges (`VERIFIED`, `ACTUAL`, `DERIVED`, `LOOKUP`, `PASS`, `FAIL`). |

---

## 2. Complete Symbolic Dictionary & Units Index

| Symbol | Definition | Default Value | SI / Engineering Unit | Origin Module |
|---|---|---|---|---|
| $m$ | Total Gross Vehicle Mass (GVW) | $152.95$ | $\text{kg}$ | `engine.py` (Mass Loop) |
| $C_{rr}$ | Rolling Resistance Coefficient | $0.015$ | dimensionless ($dl$) | `constants.py` |
| $g$ | Gravitational Acceleration | $9.81$ | $\text{m/s}^2$ | `constants.py` |
| $\alpha$ | Road Grade Slope Angle | $1.718^\circ\text{ (3\%)}$ | degrees ($^\circ$) | `intents.py` |
| $\rho$ | Air Density | $1.225$ | $\text{kg/m}^3$ | `constants.py` |
| $C_d$ | Aerodynamic Drag Coefficient | $0.55$ | dimensionless ($dl$) | `motor.py` |
| $A$ | Frontal Projected Area | $0.70$ | $\text{m}^2$ | `motor.py` |
| $v$ | Vehicle Cruise Speed | $6.944\text{ (25 km/h)}$ | $\text{m/s}$ | `needs.py` |
| $F_{Ro}$ | Rolling Resistance Force | $22.50$ | $\text{N}$ | `motor.py` |
| $F_{St}$ | Grade Resistance Force | $45.00$ | $\text{N}$ | `motor.py` |
| $F_L$ | Aerodynamic Drag Force | $11.38$ | $\text{N}$ | `motor.py` |
| $F_W$ | Total Running Resistance Force | $78.90$ | $\text{N}$ | `motor.py` |
| $P_W$ | Continuous Mechanical Shaft Power | $0.548$ | $\text{kW}$ | `motor.py` |
| $K_{peak}$ | Peak Power Sizing Multiplier | $2.0$ | dimensionless ($dl$) | `constants.py` |
| $P_{peak}$ | Peak Sizing Power | $1.096$ | $\text{kW}$ | `motor.py` |
| $E_{usable}$ | Net Usable Energy for Homologation | $0.90$ | $\text{kWh}$ | `battery.py` |
| $\eta_{sys}$ | Total Drivetrain/Battery Efficiency | $0.85$ | dimensionless ($dl$) | `constants.py` |
| $E_{eff}$ | Effective Electrical Energy Demand | $1.06$ | $\text{kWh}$ | `battery.py` |
| $DOD_{max}$ | Maximum Allowable Depth of Discharge | $0.80$ | dimensionless ($dl$) | `constants.py` |
| $K_{temp}$ | Thermal Calendar Aging Sizing Reserve | $1.24$ | dimensionless ($dl$) | `constants.py` |
| $E_{gross}$ | Minimum Gross Battery Pack Capacity | $1.64$ | $\text{kWh}$ | `battery.py` |
| $T_{margin}$ | Class F Insulation Temperature Margin | $65.7$ | $^\circ\text{C}$ | `thermal.py` |
| $d$ | CMVR Minimum Braking Distance | $3.07$ | $\text{m}$ | `vehicle_physics.py` |
| $\Delta W$ | Dynamic Braking Load Transfer | $96.0$ | $\text{N}$ | `vehicle_physics.py` |
| $R_{th}$ | Continuous Thermal Resistance | - | $\text{K/W}$ | `scorer.py` |
| $c_s$ | Solid-Phase Lithium Concentration | - | $\text{mol/m}^3$ | `pybamm_runner.py` |
| $j$ | Interfacial Reaction Current Density | - | $\text{A/m}^2$ | `pybamm_runner.py` |

---

## 3. End-to-End Presentation & Demo Cheat Sheet

When presenting or inspecting the viewer from top to bottom:

1. **Header & Master Pipeline:** Show the 5-stage architecture. Emphasize that hardware is being compiled deterministically from left to right.
2. **L6 Intent Handoff:** Point to the human prompt and the Pydantic field map. Emphasize the **Zero Calculation Invariant** in L6.
3. **L5 Orchestrator & Constants:** Show `engine.py` orchestrating 22 submodules with verified constants from Bosch, Pyrhonen, and CMVR.
4. **Mass Convergence Loop:** Explain the Chicken-and-Egg paradox. Walk through the 3 iterations ($12.4\text{kg} \rightarrow 2.1\text{kg} \rightarrow 0.2\text{kg}$) converging to $152.95\text{kg}$.
5. **Motor & Battery Physics:** Walk through the Forensic Formula Cards on the right rail. Show the exact substitutions ($F_W = 78.9\text{N}$, $P_{peak} = 1.096\text{kW}$, $E_{gross} = 1.64\text{kWh}$) and explain why PMSM and Peukert equations were safely bypassed.
6. **L4 Neo4j Graph Filtering:** Show the Cypher terminal in action. Point out why the 500W hub motor and 72V battery were rejected, and explain the 40V $\rightarrow$ 36V voltage reconciliation rule.
7. **L3 Thermal Permutation:** Explain the $R_{th}$ continuous thermal resistance calculation and loss breakdown.
8. **L2 Dynamic Simulation:** Explain the 1D tractive load profile and show the Docker PyBaMM container solving Fick's diffusion and Butler-Volmer kinetics for 3600 timesteps.
9. **V&V Matrix & CP-01 Frozen Release:** Show the final compiler diff (Theory vs. Reality). Point to the cryptographic SHA-256 digest, the `bom_manifest.json` artifact, and the 100% reproducible CP-01 frozen release stamp.
