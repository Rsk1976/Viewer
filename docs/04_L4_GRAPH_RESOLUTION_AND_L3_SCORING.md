# L4 Graph Resolution & L3 Thermal Permutation

## 1. The L4 Component Selection Problem

Once L5 derives the **PhysicsIR** (the mathematical envelope), the compiler must select physical components from a supply chain catalogue.

In ATMA, components are stored not in static flat tables, but in a **Neo4j Graph Database** containing relationship edges:
* `(:Motor)-[:FITS]->(:Chassis)`
* `(:Battery)-[:POWERS]->(:Motor)`
* `(:Controller)-[:DRIVES]->(:Motor)`

The engine treats the L5 physics outputs ($P_{peak} \ge 1.096\text{ kW}$, $E_{gross} \ge 1.64\text{ kWh}$, $V_{tier} = 36\text{V}/48\text{V}$) as strict graph filtering bounds.

```mermaid
graph TD
    L5["L5 PhysicsIR<br/>P_peak >= 1.096kW | V=36V/48V | Cargo Chassis"] --> Cypher["selector.py<br/>Execute Cypher Query against Neo4j"]
    Cypher --> NodeMotor["Match (:Motor)"]
    Cypher --> NodeBattery["Match (:Battery)"]
    Cypher --> NodeChassis["Match (:Chassis)"]

    NodeMotor --> FilterMotor{"m.peak_power >= 1.09kW?"}
    FilterMotor -- "< 1.09kW" --> RejectMotor["[REJECTED]<br/>Hub_Motor_500W (0.5kW)"]
    FilterMotor -- ">= 1.09kW" --> AcceptMotor["[PASS]<br/>M1 Motor (5.0kW, 50Nm)"]

    NodeBattery --> FilterBatt{"b.voltage_tier == 48V/36V?"}
    FilterBatt -- "Mismatch" --> RejectBatt["[REJECTED]<br/>Battery_Pack_72V"]
    FilterBatt -- "Match" --> AcceptBatt["[PASS]<br/>B1 Battery (2.5kWh)"]

    AcceptMotor --> L3["L3 Scorer<br/>scorer.py"]
    AcceptBatt --> L3

    style L5 fill:#0a0f1c,stroke:#2f80ed,stroke-width:2px,color:#ffffff
    style Cypher fill:#0a0f1c,stroke:#eb5757,stroke-width:2px,color:#ffffff
    style RejectMotor fill:#0a0f1c,stroke:#eb5757,stroke-width:1px,color:#eb5757
    style RejectBatt fill:#0a0f1c,stroke:#eb5757,stroke-width:1px,color:#eb5757
    style AcceptMotor fill:#0a0f1c,stroke:#27ae60,stroke-width:2px,color:#27ae60
    style AcceptBatt fill:#0a0f1c,stroke:#27ae60,stroke-width:2px,color:#27ae60
    style L3 fill:#0a0f1c,stroke:#ffbd2e,stroke-width:2px,color:#ffbd2e
```

---

## 2. Neo4j Cypher Query Execution

The terminal in the viewer shows the exact execution of `selector.py`:

```cypher
MATCH 
  (m:Motor)-[:FITS]->(c:Chassis),
  (b:Battery)-[:POWERS]->(m:Motor)
WHERE 
  m.peak_power >= 1.09           // kW
  AND b.voltage_tier = "48V"
  AND c.chassis_type = "Cargo_Scooter"
RETURN 
  m, b
```

### Terminal Output Trace
```
atma@compiler:~$ ./selector.py --execute
Connecting to Neo4j cluster... OK
Applying L5 Engineering Envelope bounds...
[WARN] Motor_Hub_500W rejected: peak_power (0.5kW) < 1.09kW
[WARN] Battery_Pack_72V rejected: voltage tier mismatch
[OK] 2 valid Motor candidates found.
[OK] 1 valid Battery candidate found.
Handoff to scorer.py for thermal permutation... DONE.
```

---

## 3. Voltage Reconciliation Rule

When an operator requests an unconventional or non-standard voltage (e.g., 40V), the compiler executes a strict reconciliation rule to select the nearest commercially viable controller tier:

```
+---------------------------+-----------------------------------+-----------------------------+
| OPERATOR REQUESTED        | ATMA SUPPORTED TIERS              | COMPILER SELECTED           |
| 40 V                      | 36 V / 48 V                       | 36 V                        |
+---------------------------+-----------------------------------+-----------------------------+
```
* **Reconciliation Rationale:** 36V is the nearest standard ATMA controller tier for the $1.2\text{ kW}$ peak power class, ensuring minimal phase current switching losses without requiring custom MOSFET voltage ratings.

---

## 4. L3 Thermal Permutation & Scorer (`scorer.py`)

Components passing the L4 graph filter are combined into candidate permutations. The `scorer.py` module evaluates whether each pairing can survive continuous thermal load without insulation breakdown.

### Continuous Thermal Resistance Formula ($R_{th}$)
$$R_{th} = \frac{T_{max} - T_{amb}}{P_{loss}}$$

Where:
* $T_{max} = 155^\circ\text{C}$ (Maximum winding temperature before Class F insulation degradation)
* $T_{amb} = 38^\circ\text{C}$ (Peak ambient design temperature)
* $P_{loss} = P_{cu,ac} + P_{fe,harm} + P_{mag}$ (Total continuous electromagnetic losses)

### Loss Decomposition:
1. **AC Copper Losses ($P_{cu,ac}$):**
   $$P_{cu,ac} = P_{cu,dc} \times k_{R,dowell} \quad (k_{R,dowell} = 1.12)$$
   Accounts for high-frequency skin and proximity effects in concentrated windings under PWM excitation.
2. **Harmonic Iron Losses ($P_{fe,harm}$):**
   $$P_{fe,harm} = P_{fe,fund} \times K_{iron,harm} \quad (K_{iron,harm} = 1.15)$$
   Accounts for 5th, 7th, and 11th stator iron core harmonic eddy currents and hysteresis.
3. **Magnet Eddy Current Losses ($P_{mag}$):**
   $$P_{mag} = P_{mag,base} \times K_{magnet,eddy} \quad (K_{magnet,eddy} = 0.97)$$

### Thermal Rejection Rule
The module computes the maximum allowable thermal resistance:
$$R_{th,allowable} = \frac{155 - 38}{P_{loss}}$$
If a candidate motor/controller permutation has an actual thermal resistance $R_{th,actual} > R_{th,allowable}$, it is **instantly rejected** to prevent in-service motor burn-out.

---

## 5. The Selected Bill of Materials (BOM)

| Component | Selected Model | Specification | Status |
|---|---|---|---|
| **Motor** | **M1** | $5.0\text{ kW Peak}, 50\text{ Nm}$ | `PASS` |
| **Battery** | **B1** | $2.5\text{ kWh Gross Capacity}, 48\text{V}$ | `PASS` |
| **Controller** | **C1** | $36\text{V / 48V Compatible MCU}$ | `PASS` |
