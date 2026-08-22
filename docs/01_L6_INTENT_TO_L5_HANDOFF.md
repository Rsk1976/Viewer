# L6 Intent to L5 PhysicsIR Handoff

## 1. The Human Intent Problem

Engineering begins with an operational need. However, human operators communicate in ambiguous, multi-clause natural language filled with implicit assumptions, regional colloquialisms, and qualitative preferences.

In the ATMA Engineering Execution Explorer, the active benchmark scenario is:

> *"I want a two-wheeler cargo scooter for light parcel delivery in Chennai, city roads only. Low top speed around 25 km/h is fine, range about 50 km, single rider carrying roughly 10 kg of parcels. I'd prefer a 40V powertrain. Budget up to ₹1,50,000."*

This statement cannot be directly evaluated by a physics solver or a CAE tool. It requires **formal semantic distillation** into a strictly typed mathematical contract without injecting arbitrary hallucinations or early calculations.

---

## 2. The L6 NLP Pipeline Architecture

```mermaid
graph TD
    A["Raw Human Intent Prompt<br/>(Unstructured Text)"] --> B["domain_classifier.py<br/>Domain & Subtype Resolution"]
    B -->|Domain: vehicle / 2w_cargo| C["needs.py<br/>Prompt Injection & Pydantic Extraction"]
    C --> D["Pydantic Contract: L6PhysicsInput<br/>Strict Typed Dictionary"]
    D --> E["Physics Intent Field Map<br/>(Zero Calculation Boundary)"]
    E --> F["L5 Physics Engine<br/>engine.py (compute_ir)"]

    style A fill:#0a0f1c,stroke:#2f80ed,stroke-width:1px,color:#2f80ed
    style B fill:#0a0f1c,stroke:#2f80ed,stroke-width:2px,color:#2f80ed
    style C fill:#0a0f1c,stroke:#2f80ed,stroke-width:2px,color:#2f80ed
    style D fill:#0a0f1c,stroke:#27ae60,stroke-width:2px,color:#27ae60
    style E fill:#0a0f1c,stroke:#eb5757,stroke-width:2px,color:#eb5757
    style F fill:#0a0f1c,stroke:#2f80ed,stroke-width:2px,color:#2f80ed
```

### Module 1: `domain_classifier.py`
* **Source Location:** `backend/app/pipeline/nodes/needs/domain_classifier.py`
* **Function:** Classifies raw text into a recognized vehicle domain and subtype.
* **Resolved Output:** Domain = `vehicle`, Subtype = `2w_cargo` (Two-wheeler delivery scooter).

### Module 2: `needs.py`
* **Source Location:** `backend/app/pipeline/nodes/needs/needs.py`
* **Function:** Injects the domain-specific system prompt into the LLM gateway, enforcing output format conformance against the `L6PhysicsInput` Pydantic model.
* **Validation Rule:** All quantitative parameters are cast to explicit SI / metric units with absolute bounds checking.

---

## 3. The 6-Field Physics Intent Mapping Contract

The table below details the exact mapping from the operator's prompt into the physics engine parameters:

| # | Field Name | Operator Source Text | Derived Field Value | Classification Type | Engineering Role & Boundary |
|---|---|---|---|---|---|
| **1** | `PAYLOAD` | *"light parcel delivery (10 kg) + single rider"* | `payload_kg = 10` | `REQUIRED_PARAM` | Added to standard 75 kg rider mass during GVW convergence. |
| **2** | `RANGE` | *"range about 50 km"* | `range_km = 50` | `REQUIRED_PARAM` | Sizing baseline for CMVR homologation energy integration. |
| **3** | `SPEED` | *"Low top speed around 25 km/h"* | `target_speed_kmh = 25` | `REQUIRED_PARAM` | Converted to cruise velocity $v = 6.94\text{ m/s}$ for aerodynamic drag and power. |
| **4** | `VOLTAGE` | *"prefer a 40V powertrain"* | `voltage_preference_V = 40` | `PREFERENCE` | Soft constraint; reconciled against discrete ATMA controller tiers (36V / 48V). |
| **5** | `GRADE` | *"Chennai, city roads only (0% Baseline)"* | `terrain = City, grade = 3%` | `ASSUMPTION` | Standard urban flyover / slope gradient assumption for city delivery cycles. |
| **6** | `BUDGET` | *"Budget up to ₹1,50,000"* | `budget_inr = 150000` | `CONSTRAINT` | Hard commercial filter applied during L4 BOM selection. |

---

## 4. The "Zero Calculation" Invariant

> [!IMPORTANT]
> **NO CALCULATION OCCURS IN L6.**
> L6 is strictly an extraction and normalization stage. It is forbidden from computing power, battery capacity, tractive forces, or gear ratios. Any mathematical operation performed before `engine.py` violates the deterministic contract of the ATMA compiler.

### Forensic Provenance
* **Source Node:** `backend/app/pipeline/nodes/needs`
* **Target Orchestrator:** `backend/app/pipeline/nodes/component_sizing/2W/physics_engine/engine.py`
* **Target Function:** `compute_ir(intent: L6PhysicsInput)`
* **Status:** `VERIFIED`
