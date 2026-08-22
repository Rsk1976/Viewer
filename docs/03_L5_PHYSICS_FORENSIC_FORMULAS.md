# L5 Physics: Complete Forensic Formulas & Mathematical Derivations

This document provides a forensic breakdown of every mathematical equation executed, derived, or bypassed within the **L5 Physics Engine** of the ATMA compiler.

---

## 1. Motor & Tractive Physics Operations

### Operation M-01: Rolling Resistance Force ($F_{Ro}$)
* **Why Triggered:** Constant physical force opposing tyre-road interface motion at all speeds.
* **Governing Equation:**
  $$F_{Ro} = C_{rr} \times m \times g$$
* **Inputs:**
  * $C_{rr} = 0.015\text{ (dl)}$ [Rolling resistance coefficient]
  * $m = 152.95\text{ kg}$ [Final converged gross vehicle mass]
  * $g = 9.81\text{ m/s}^2$ [Gravitational acceleration]
* **Numerical Substitution:**
  $$F_{Ro} = 0.015 \times 152.95 \times 9.81 = 22.50\text{ N}$$
* **Unit Derivation:** $\text{dl} \times \text{kg} \times (\text{m/s}^2) = \text{kg}\cdot\text{m/s}^2 = \text{N}$
* **Code Trace:** `motor.py::compute_rolling_resistance()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation M-02: Grade Resistance Force ($F_{St}$)
* **Why Triggered:** Gravitational force component opposing vehicle climb along the operator's specified road slope.
* **Governing Equation:**
  $$F_{St} = m \times g \times \sin(\alpha)$$
  Where slope angle $\alpha = \arctan\left(\frac{\text{grade}_{\%}}{100}\right) = \arctan(0.03) \approx 1.718^\circ$.
* **Inputs:**
  * $m = 152.95\text{ kg}$
  * $g = 9.81\text{ m/s}^2$
  * $\alpha = 1.718^\circ\text{ (3\% grade)}$
* **Numerical Substitution:**
  $$F_{St} = 152.95 \times 9.81 \times \sin(1.718^\circ) = 45.00\text{ N}$$
* **Unit Derivation:** $\text{kg} \times (\text{m/s}^2) \times \text{dl} = \text{N}$
* **Code Trace:** `motor.py::compute_grade_resistance()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation M-03: Aerodynamic Drag Override Branch
* **Status:** `NOT RECORDED` / `NOT TRIGGERED`
* **Branch Decision:** Speed $v = 25\text{ km/h} < 30\text{ km/h}$. Low-speed drag override was not required; standard quadratic continuum model was preserved.
* **Code Trace:** `motor.py`

---

### Operation M-04: Aerodynamic Drag Force ($F_L$)
* **Why Triggered:** Air resistance opposing vehicle frontal area at cruise velocity.
* **Governing Equation:**
  $$F_L = \frac{1}{2} \times \rho \times C_d \times A \times v^2$$
* **Inputs:**
  * $\rho = 1.225\text{ kg/m}^3$ [Air density]
  * $C_d = 0.55\text{ (dl)}$ [Drag coefficient for delivery scooter]
  * $A = 0.70\text{ m}^2$ [Frontal projected area]
  * $v = 25\text{ km/h} = \frac{25}{3.6} = 6.944\text{ m/s}$ [Cruise velocity]
* **Numerical Substitution:**
  $$F_L = 0.5 \times 1.225 \times 0.55 \times 0.70 \times (6.944)^2 = 11.38 \approx 11.4\text{ N}$$
* **Unit Derivation:** $(\text{kg/m}^3) \times \text{dl} \times \text{m}^2 \times (\text{m/s})^2 = \frac{\text{kg}\cdot\text{m}^2\cdot\text{m}^2}{\text{m}^3\cdot\text{s}^2} = \text{kg}\cdot\text{m/s}^2 = \text{N}$
* **Code Trace:** `motor.py::compute_aero_drag()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation M-05: Total Running Resistance ($F_W$)
* **Why Triggered:** Linear superposition of all tractive force vectors required at the wheel contact patch.
* **Governing Equation:**
  $$F_W = F_{Ro} + F_{St} + F_L$$
* **Inputs:**
  * $F_{Ro} = 22.5\text{ N}$
  * $F_{St} = 45.0\text{ N}$
  * $F_L = 11.4\text{ N}$
* **Numerical Substitution:**
  $$F_W = 22.5 + 45.0 + 11.4 = 78.9\text{ N}$$
* **Unit Derivation:** $\text{N} + \text{N} + \text{N} = \text{N}$
* **Code Trace:** `motor.py::compute_running_resistance()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation M-06: Continuous Power at Motor Shaft ($P_W$)
* **Why Triggered:** Steady-state mechanical shaft power required to sustain $25\text{ km/h}$ over a $3\%$ grade.
* **Governing Equation:**
  $$P_W = \frac{F_W \times v}{\eta_{drive} \times 1000}$$
* **Inputs:**
  * $F_W = 78.9\text{ N}$
  * $v = 6.944\text{ m/s}$
  * $\eta_{drive} = 1.0\text{ (direct hub reference)}$
* **Numerical Substitution:**
  $$P_W = \frac{78.9 \times 6.944}{1.0 \times 1000} = 0.5479 \approx 0.548\text{ kW}$$
* **Unit Derivation:** $\frac{\text{N} \times (\text{m/s})}{\text{dl}} = \frac{\text{N}\cdot\text{m}}{\text{s}} = \text{W} \longrightarrow \text{kW}$
* **Code Trace:** `motor.py::compute_continuous_power()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation M-07: Peak Sizing Power ($P_{peak}$)
* **Why Triggered:** Ensures sufficient torque and current headroom for vehicle launch, acceleration, and overtaking.
* **Governing Equation:**
  $$P_{peak} = P_W \times K_{peak}$$
* **Inputs:**
  * $P_W = 0.548\text{ kW}$
  * $K_{peak} = 2.0\text{ (dl)}$
* **Numerical Substitution:**
  $$P_{peak} = 0.548 \times 2.0 = 1.096\text{ kW}$$
* **Unit Derivation:** $\text{kW} \times \text{dl} = \text{kW}$
* **Code Trace:** `motor.py::compute_peak_power()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation M-08: PMSM Internal Electromagnetic Torque ($T_e$) [Bypassed]
* **Governing Equation:**
  $$T_e = \frac{3}{2} p \left[ \psi_m I_q + (L_d - L_q) I_d I_q \right]$$
* **Status:** `NOT_USED` / `BYPASSED`
* **Reason for Omission:** Detailed rotor magnetic flux linkage ($\psi_m$) and $d-q$ frame reluctance saliency $(L_d - L_q)$ are internal machine design concerns. High-level L5 sizing bounds shaft torque; detailed electromagnetic solve is deferred to the L4 Motor Catalogue selection.
* **Code Trace:** `pmsm.py::ipmsm_torque()`

---

### Operation M-09: Rotor Polar Moment of Inertia ($J$) [Bypassed]
* **Governing Equation:**
  $$J = \frac{1}{2} m_r r^2$$
* **Status:** `NOT_USED` / `BYPASSED`
* **Reason for Omission:** Rotor rotational inertia dynamics only impact aggressive high-frequency transient acceleration, negligible for a $25\text{ km/h}$ urban cargo scooter.
* **Code Trace:** `motor_physics.py::calculate_rotor_inertia()`

---

## 2. Battery & Energy Operations

### Operation B-01: Homologation Usable Energy ($E_{usable}$)
* **Why Triggered:** Base energy requirement to achieve the target 50 km homologation range.
* **Governing Equation:**
  $$E_{usable} = \text{Lookup}(CMVR\_CONSUMPTION, P_{peak}) \times R$$
* **Inputs:**
  * Specific Consumption $= 18.0\text{ Wh/km}$ (Lookup for $P_{peak} \approx 1.1\text{ kW}$ class)
  * Range $R = 50\text{ km}$
* **Numerical Substitution:**
  $$E_{usable} = 18.0\text{ Wh/km} \times 50\text{ km} = 900\text{ Wh} = 0.90\text{ kWh}$$
* **Unit Derivation:** $(\text{Wh/km}) \times \text{km} = \text{Wh} \longrightarrow \text{kWh}$
* **Code Trace:** `battery.py::cmvr_homologation_lookup()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation B-02: Effective Energy Demand ($E_{eff}$)
* **Why Triggered:** Accounts for cumulative conversion losses across drivetrain and battery internal impedance.
* **Governing Equation:**
  $$E_{eff} = \frac{E_{usable}}{\eta_{drive} \times \eta_{batt}} = \frac{E_{usable}}{\eta_{sys}}$$
* **Inputs:**
  * $E_{usable} = 0.90\text{ kWh}$
  * $\eta_{sys} = 0.85\text{ (dl)}$
* **Numerical Substitution:**
  $$E_{eff} = \frac{0.90}{0.85} = 1.0588 \approx 1.06\text{ kWh}$$
* **Unit Derivation:** $\frac{\text{kWh}}{\text{dl}} = \text{kWh}$
* **Code Trace:** `battery.py::compute_effective_energy()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation B-03: Gross Pack Sizing Capacity ($E_{gross}$)
* **Why Triggered:** Protects against cell degradation from deep discharge and accounts for hot Indian climate aging.
* **Governing Equation:**
  $$E_{gross} = \frac{E_{eff}}{DOD_{max}} \times K_{temp}$$
* **Inputs:**
  * $E_{eff} = 1.06\text{ kWh}$
  * $DOD_{max} = 0.80\text{ (80\% maximum depth of discharge for 3000-cycle LFP life)}$
  * $K_{temp} = 1.24\text{ (Thermal calendar aging reserve for } 38^\circ\text{C+ ambient)}$
* **Numerical Substitution:**
  $$E_{gross} = \frac{1.06}{0.80} \times 1.24 = 1.643 \approx 1.64\text{ kWh}$$
* **Unit Derivation:** $\frac{\text{kWh}}{\text{dl}} \times \text{dl} = \text{kWh}$
* **Code Trace:** `battery.py::compute_gross_capacity()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation B-04: Peukert Rate-Dependent Capacity ($C_p$) [Bypassed]
* **Governing Equation:**
  $$C_p = I^k \times t$$
* **Status:** `NOT_USED` / `BYPASSED`
* **Reason for Omission:** Peukert non-linear discharge capacity loss is significant only at high discharge C-rates ($>2\text{C}$). For this vehicle, average continuous draw is $<0.5\text{C}$, making standard linear Coulombic counting mathematically rigorous.
* **Code Trace:** `battery_physics.py::compute_peukert_capacity()`

---

## 3. Controller & Thermal Operations

### Operation C-01: Microcontroller Unit (MCU) Tier Selection
* **Why Triggered:** Selects lowest voltage/current tier capable of supplying peak motor phase current without thermal derating.
* **Governing Equation:**
  $$\text{Tier} = \text{Lookup}(MCU\_TIERS, P_{peak})$$
* **Inputs:**
  * $P_{peak} = 1.096\text{ kW}$
* **Numerical Substitution:**
  $$\text{Tier} = \text{Lookup}(< 1.44\text{ kW}) \longrightarrow \mathbf{36\text{ V (Tier 1)}}$$
* **Code Trace:** `controller.py::compute_controller_sizing()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation T-01: Thermal Precheck & Insulation Margin ($T_{margin}$)
* **Why Triggered:** Proves the machine operates within IEC 60085 Class F insulation limits in peak Chennai summer ambient.
* **Governing Equation:**
  $$T_{margin} = T_{limit} - T_{ambient} - \Delta T_{rise}$$
* **Inputs:**
  * $T_{limit} = 155.0^\circ\text{C}$ [Class F insulation limit]
  * $T_{ambient} = 38.0^\circ\text{C}$ [Chennai max ambient design point]
  * $\Delta T_{rise} = 51.3^\circ\text{C}$ [Estimated stator steady-state temperature rise]
* **Numerical Substitution:**
  $$T_{margin} = 155.0 - 38.0 - 51.3 = 65.7^\circ\text{C}$$
* **Unit Derivation:** $^\circ\text{C} - ^\circ\text{C} - ^\circ\text{C} = ^\circ\text{C}$
* **Code Trace:** `thermal.py::compute_thermal_precheck()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

## 4. Vehicle Dynamics Operations

### Operation V-01: Minimum Braking Distance ($d$)
* **Why Triggered:** Validates compliance with CMVR mandatory safety braking distance.
* **Governing Equation:**
  $$d = \frac{v^2}{2 \mu g}$$
* **Inputs:**
  * $v = 6.944\text{ m/s}$ ($25\text{ km/h}$)
  * $\mu = 0.80\text{ (Tyre-road friction coefficient on dry asphalt)}$
  * $g = 9.81\text{ m/s}^2$
* **Numerical Substitution:**
  $$d = \frac{(6.944)^2}{2 \times 0.80 \times 9.81} = \frac{48.22}{15.696} = 3.07\text{ m}$$
* **Unit Derivation:** $\frac{(\text{m/s})^2}{\text{dl} \times (\text{m/s}^2)} = \frac{\text{m}^2/\text{s}^2}{\text{m/s}^2} = \text{m}$
* **Code Trace:** `vehicle_physics.py::compute_braking()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation V-02: Dynamic Longitudinal Load Transfer ($\Delta W$)
* **Why Triggered:** Sizes front fork suspension and verifies front wheel traction during maximum braking.
* **Governing Equation:**
  $$\Delta W = \frac{m \times a \times h_{cg}}{L}$$
* **Inputs:**
  * $m = 152.95\text{ kg}$
  * $a = 1.50\text{ m/s}^2$ [Deceleration rate]
  * $h_{cg} = 0.44\text{ m}$ [Center of gravity height]
  * $L = 1.05\text{ m}$ [Wheelbase length]
* **Numerical Substitution:**
  $$\Delta W = \frac{152.95 \times 1.50 \times 0.44}{1.05} = 96.14 \approx 96.0\text{ N}$$
* **Unit Derivation:** $\frac{\text{kg} \times (\text{m/s}^2) \times \text{m}}{\text{m}} = \text{N}$
* **Code Trace:** `vehicle_physics.py::compute_weight_transfer()`
* **Verification Status:** Units: `PASS` | Numeric: `PASS` | Source: `VERIFIED` | Status: `ACTUAL`

---

### Operation V-03: Cornering Centripetal Force ($F_y$) [Bypassed]
* **Governing Equation:**
  $$F_y = \frac{m v^2}{R}$$
* **Status:** `NOT_USED` / `BYPASSED`
* **Reason for Omission:** Lateral tyre slip dynamics are non-critical constraints for low-speed urban cargo delivery sizing.
* **Code Trace:** `vehicle_physics.py::calculate_cornering_force()`

---

### Operation V-04: Suspension Ride Frequency ($f_n$) [Bypassed]
* **Governing Equation:**
  $$f_n = \frac{1}{2\pi} \sqrt{\frac{K_s}{m_s}}$$
* **Status:** `NOT_USED` / `BYPASSED`
* **Reason for Omission:** Chassis comfort and sprung-mass eigenfrequency matching are resolved in the L4 Chassis SDK.
* **Code Trace:** `suspension_physics.py::calculate_ride_frequency()`

---

### Operation V-05: Anti-Dive Kinematics ($\%\text{Anti-Dive}$) [Bypassed]
* **Governing Equation:**
  $$\% \text{Anti-Dive} = \frac{h_{cg} \tan(\theta)}{L} \times 100$$
* **Status:** `NOT_USED` / `BYPASSED`
* **Reason for Omission:** Brake pitch mitigation is a linkage geometry parameter bypassed during gross longitudinal power sizing.
* **Code Trace:** `suspension_physics.py::calculate_anti_dive()`

---

### Operation V-06: Steering Trail Geometry ($t$) [Bypassed]
* **Governing Equation:**
  $$t = \frac{R_w \sin(\theta_R) - O}{\cos(\theta_R)}$$
* **Status:** `NOT_USED` / `BYPASSED`
* **Reason for Omission:** Caster angle ($\theta_R$), fork offset ($O$), and wheel radius ($R_w$) determine self-centering torque, having zero impact on battery or motor sizing.
* **Code Trace:** `steering_physics.py::calculate_trail()`
