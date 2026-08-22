import { EngineeringOperation } from '../components/ForensicFormulaCard';

export const scenario = {
  intent: {
    humanStatement: "I want a two-wheeler cargo scooter for light parcel delivery in Chennai, city roads only. Low top speed around 25 km/h is fine, range about 50 km, single rider carrying roughly 10 kg of parcels. I'd prefer a 40V powertrain. Budget up to ₹1,50,000."
  },
  l6ToL5: {
    marketingClaims: [],
    engineeringContracts: [],
    mappings: [
      { source: "light parcel delivery (10 kg) + single rider", consumer: "payload_kg = 10", field: "PAYLOAD", value: "REQUIRED_PARAM" },
      { source: "range about 50 km", consumer: "range_km = 50", field: "RANGE", value: "REQUIRED_PARAM" },
      { source: "Low top speed around 25 km/h", consumer: "target_speed_kmh = 25", field: "SPEED", value: "REQUIRED_PARAM" },
      { source: "prefer a 40V powertrain", consumer: "voltage_preference_V = 40", field: "VOLTAGE", value: "PREFERENCE" },
      { source: "Chennai, city roads only (0% Baseline)", consumer: "terrain = City, grade = 3%", field: "GRADE", value: "ASSUMPTION" },
      { source: "Budget up to ₹1,50,000", consumer: "budget_inr = 150000", field: "BUDGET", value: "CONSTRAINT" }
    ],
    file: "l6_node.py"
  },
  components: {
    motors: [
      { id: "M1", torque: "50Nm", power: "5.0", status: "PASS", reason: "" }
    ],
    batteries: [
      { id: "B1", capacity: "2.5", status: "PASS", reason: "" }
    ],
    selected: {
      motor: "M1",
      battery: "B1",
      controller: "C1"
    },
    voltageReconciliation: {
      requested: "40 V",
      supportedTiers: "36 V / 48 V",
      selected: "36 V",
      reason: "Nearest supported ATMA controller tier for 1.2kW peak power class."
    }
  },
  physics: {
    constants: [
      { symbol: "C_{rr}", value: "0.015", unit: "dl", source: "CONSTANTS.PY", purpose: "Rolling resistance coefficient", ref: "Bosch Automotive Handbook" },
      { symbol: "g", value: "9.81", unit: "\\text{m/s}^2", source: "CONSTANTS.PY", purpose: "Gravity", ref: "Standard" },
      { symbol: "\\rho", value: "1.225", unit: "\\text{kg/m}^3", source: "CONSTANTS.PY", purpose: "Air density", ref: "Standard Atmosphere" },
      { symbol: "\\eta_{drive}", value: "0.85", unit: "dl", source: "CONSTANTS.PY", purpose: "Drivetrain efficiency", ref: "Pyrhonen" },
      { symbol: "K_{peak}", value: "2", unit: "dl", source: "CONSTANTS.PY", purpose: "Peak power multiplier", ref: "Internal Data" },
      { symbol: "K_{regen}", value: "0.6", unit: "dl", source: "CONSTANTS.PY", purpose: "Regen recovery factor", ref: "Track Data" }
    ],
    engine: {
      file: "physics_engine.py",
      function: "run_physics_engine()",
      orchestrates: [
        "CONSTANTS.PY",
        "MOTOR.PY",
        "MOTOR_PHYSICS.PY",
        "MOTOR_ENGINEERING.PY",
        "PMSM.PY",
        "BATTERY.PY",
        "BATTERY_PHYSICS.PY",
        "BATTERY_CONFIG.PY",
        "BATTERY_ENGINEERING.PY",
        "CONTROLLER.PY",
        "CONTROLLER_ENGINEERING.PY",
        "THERMAL.PY",
        "VEHICLE_PHYSICS.PY",
        "ROAD_LOAD.PY",
        "BRAKE_PHYSICS.PY",
        "STEERING_PHYSICS.PY",
        "SUSPENSION_PHYSICS.PY",
        "ERGONOMICS_PHYSICS.PY",
        "DRIVETRAIN_ENGINEERING.PY",
        "INTENTS.PY",
        "SCHEMA_TYPES.PY",
        "VALIDATOR.PY",
        "HASHER.PY"
      ]
    },
    massConvergence: {
      iterations: [
        { id: 1, delta: "12.4" },
        { id: 2, delta: "2.1" },
        { id: 3, delta: "0.2" }
      ],
      steps: [
        { title: "Initial Mass", math: "m_0 = 84 \\text{ kg (Vehicle)} + 75 \\text{ kg (Rider)} + 10 \\text{ kg (Payload)}", result: "169 kg" }
      ],
      finalMass: "152.95 kg",
      error: "0.2 kg"
    },
    motorOperations: [
      {
        id: "M-01",
        name: "ROLLING RESISTANCE",
        formula: "F_{Ro} = C_{rr} \\times m \\times g",
        inputs: [
          { symbol: "C_{rr}", value: "0.015", unit: "dl" },
          { symbol: "m", value: "152.95", unit: "kg" },
          { symbol: "g", value: "9.81", unit: "m/s^2" }
        ],
        substitution: "F_{Ro} = 0.015 \\times 152.95 \\times 9.81",
        result: { value: 22.5, unit: "N" },
        unitDerivation: { from: "dl \\times (m/s^2) \\times kg", to: "N" },
        whyTriggered: "Constant force opposing motion at all speeds.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "motor.py",
        function: "compute_rolling_resistance()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "M-02",
        name: "GRADE RESISTANCE",
        formula: "F_{St} = m \\times g \\times \\sin(\\alpha)",
        inputs: [
          { symbol: "m", value: "152.95", unit: "kg" },
          { symbol: "g", value: "9.81", unit: "m/s^2" },
          { symbol: "\\alpha", value: "3", unit: "%" }
        ],
        substitution: "F_{St} = 152.95 \\times 9.81 \\times \\sin(1.71^\\circ)",
        result: { value: 45.0, unit: "N" },
        unitDerivation: { from: "kg \\times m/s^2 \\times dl", to: "N" },
        whyTriggered: "Force required to overcome L6 target grade.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "motor.py",
        function: "compute_grade_resistance()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "M-03",
        name: "Aero Drag (Override)",
        inputs: [],
        branchReason: "Speed < 30 km/h, aero contribution negligible. Reverted to standard drag model.",
        sourceFile: "motor.py",
        status: "NOT_RECORDED",
        isBranch: true,
        branchDecision: "NOT TRIGGERED"
      } as EngineeringOperation,
      {
        id: "M-04",
        name: "AERO DRAG",
        formula: "F_L = 0.5 \\times \\rho \\times C_d \\times A \\times v^2",
        inputs: [
          { symbol: "\\rho", value: "1.225", unit: "kg/m^3" },
          { symbol: "C_d", value: "0.55", unit: "dl" },
          { symbol: "A", value: "0.7", unit: "m^2" },
          { symbol: "v", value: "6.94", unit: "m/s" }
        ],
        substitution: "F_L = 0.5 \\times 1.225 \\times 0.55 \\times 0.7 \\times 6.94^2",
        result: { value: 11.4, unit: "N" },
        unitDerivation: { from: "kg/m^3 \\times (m/s)^2 \\times dl \\times m^2", to: "N" },
        whyTriggered: "Air resistance at L6 target speed.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "motor.py",
        function: "compute_aero_drag()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "M-05",
        name: "RUNNING RESISTANCE",
        formula: "F_W = F_{Ro} + F_{St} + F_L",
        inputs: [
          { symbol: "F_{Ro}", value: "22.5", unit: "N" },
          { symbol: "F_{St}", value: "45.0", unit: "N" },
          { symbol: "F_L", value: "11.4", unit: "N" }
        ],
        substitution: "F_W = 22.5 + 45.0 + 11.4",
        result: { value: 78.9, unit: "N" },
        unitDerivation: { from: "N + N + N", to: "N" },
        whyTriggered: "Sum of all tractive forces required at wheels.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "motor.py",
        function: "compute_running_resistance()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "M-06",
        name: "CONTINUOUS POWER",
        formula: "P_W = \\frac{F_W \\times v}{\\eta_{drive}}",
        inputs: [
          { symbol: "F_W", value: "78.9", unit: "N" },
          { symbol: "v", value: "6.94", unit: "m/s" },
          { symbol: "\\eta_{drive}", value: "1.0", unit: "dl" }
        ],
        substitution: "P_W = \\frac{78.9 \\times 6.94}{1.0}",
        result: { value: 0.548, unit: "kW" },
        unitDerivation: { from: "N \\times m/s / dl", to: "kW" },
        whyTriggered: "Mechanical power required at motor shaft.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "motor.py",
        function: "compute_continuous_power()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "M-07",
        name: "PEAK POWER",
        formula: "P_{peak} = P_W \\times K_{peak}",
        inputs: [
          { symbol: "P_W", value: "0.548", unit: "kW" },
          { symbol: "K_{peak}", value: "2.0", unit: "dl" }
        ],
        substitution: "P_{peak} = 0.548 \\times 2.0",
        result: { value: 1.096, unit: "kW" },
        unitDerivation: { from: "kW \\times dl", to: "kW" },
        whyTriggered: "Overtaking and launch transient sizing.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "motor.py",
        function: "compute_peak_power()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "M-08",
        name: "PMSM INTERNAL TORQUE",
        formula: "T = \\frac{3}{2} p (\\psi_m I_q + (L_d - L_q) I_d I_q)",
        inputs: [],
        whyTriggered: "Detailed magnetic flux linkage calculations are not required for high-level L6-to-L5 sizing. These are resolved by the L4 Motor SDK.",
        sourceFile: "pmsm.py",
        function: "ipmsm_torque()",
        status: "NOT_USED"
      } as EngineeringOperation,
      {
        id: "M-09",
        name: "ROTOR INERTIA",
        formula: "J = \\frac{1}{2} m_r r^2",
        inputs: [],
        whyTriggered: "Rotor inertia dynamics only affect high-performance transient acceleration, which is negligible for a 25km/h cargo scooter.",
        sourceFile: "motor_physics.py",
        function: "calculate_rotor_inertia()",
        status: "NOT_USED"
      } as EngineeringOperation
    ],
    batteryOperations: [
      {
        id: "B-01",
        name: "CMVR LOOKUP",
        formula: "E_{usable} = \\text{Lookup}(CMVR\\_CONSUMPTION, P_{peak}) \\times R",
        inputs: [
          { symbol: "P_{peak}", value: "1.096", unit: "kW" },
          { symbol: "R", value: "50", unit: "km" }
        ],
        substitution: "E_{usable} = 18.0 \\times 50",
        result: { value: 0.90, unit: "kWh" },
        unitDerivation: { from: "Wh/km \\times km", to: "kWh" },
        whyTriggered: "Base energy required to hit L6 homologation range.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "battery.py",
        function: "cmvr_homologation_lookup()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "B-02",
        name: "EFFECTIVE ENERGY",
        formula: "E_{eff} = \\frac{E_{usable}}{\\eta_{drive} \\times \\eta_{batt}}",
        inputs: [
          { symbol: "E_{usable}", value: "0.90", unit: "kWh" },
          { symbol: "\\eta_{sys}", value: "0.85", unit: "dl" }
        ],
        substitution: "E_{eff} = \\frac{0.90}{0.85}",
        result: { value: 1.06, unit: "kWh" },
        unitDerivation: { from: "kWh / dl", to: "kWh" },
        whyTriggered: "Accounts for drivetrain and battery conversion efficiencies.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "battery.py",
        function: "compute_effective_energy()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "B-03",
        name: "GROSS PACK CAPACITY",
        formula: "E_{gross} = \\frac{E_{eff}}{DOD_{max}} \\times K_{temp}",
        inputs: [
          { symbol: "E_{eff}", value: "1.06", unit: "kWh" },
          { symbol: "DOD_{max}", value: "0.80", unit: "dl" },
          { symbol: "K_{temp}", value: "1.24", unit: "dl" }
        ],
        substitution: "E_{gross} = \\frac{1.06}{0.80} \\times 1.24",
        result: { value: 1.64, unit: "kWh" },
        unitDerivation: { from: "(kWh / dl) \\times dl", to: "kWh" },
        whyTriggered: "Prevents deep discharge degradation and accounts for thermal variance.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "battery.py",
        function: "compute_gross_capacity()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "B-04",
        name: "PEUKERT EFFECT CAPACITY",
        formula: "C_p = I^k t",
        inputs: [],
        whyTriggered: "Peukert's law governs capacity loss at high discharge rates. Since a 25km/h scooter draws very low C-rates (< 0.5C), standard coulombic counting is sufficient.",
        sourceFile: "battery_physics.py",
        function: "compute_peukert_capacity()",
        status: "NOT_USED"
      } as EngineeringOperation
    ],
    controllerOperations: [
      {
        id: "C-01",
        name: "MCU TIER SELECTION",
        formula: "\\text{Tier} = \\text{Lookup}(MCU\\_TIERS, P_{peak})",
        inputs: [
          { symbol: "P_{peak}", value: "1.096", unit: "kW" }
        ],
        substitution: "\\text{Tier} = \\text{Lookup}(< 1.44 \\text{ kW})",
        result: { value: 36, unit: "V (Tier 1)" },
        unitDerivation: { from: "kW \\rightarrow V", to: "V" },
        whyTriggered: "Required to ensure MCU can supply peak phase current without derating.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "controller.py",
        function: "compute_controller_sizing()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation
    ],
    thermalOperations: [
      {
        id: "T-01",
        name: "THERMAL PRECHECK",
        formula: "T_{margin} = \\text{Limit} - T_{ambient} - \\Delta T_{rise}",
        inputs: [
          { symbol: "\\text{Limit}", value: "155", unit: "^{\\circ}\\text{C}" },
          { symbol: "T_{ambient}", value: "38", unit: "^{\\circ}\\text{C}" },
          { symbol: "\\Delta T_{rise}", value: "51.3", unit: "^{\\circ}\\text{C}" }
        ],
        substitution: "T_{margin} = 155 - 38 - 51.3",
        result: { value: 65.7, unit: "^{\\circ}\\text{C}" },
        unitDerivation: { from: "^{\\circ}\\text{C}", to: "^{\\circ}\\text{C}" },
        whyTriggered: "Validates continuous operating envelope in peak Indian ambient.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "thermal.py",
        function: "compute_thermal_precheck()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation
    ],
    vehicleDynamicsOperations: [
      {
        id: "V-01",
        name: "BRAKING DISTANCE",
        formula: "d = \\frac{v^2}{2 \\mu g}",
        inputs: [
          { symbol: "v", value: "6.94", unit: "m/s" },
          { symbol: "\\mu", value: "0.8", unit: "dl" },
          { symbol: "g", value: "9.81", unit: "m/s^2" }
        ],
        substitution: "d = \\frac{6.94^2}{2 \\times 0.8 \\times 9.81}",
        result: { value: 3.07, unit: "m" },
        unitDerivation: { from: "(m/s)^2 / (m/s^2)", to: "m" },
        whyTriggered: "CMVR minimum braking distance regulation.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "vehicle_physics.py",
        function: "compute_braking()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "V-02",
        name: "LOAD TRANSFER",
        formula: "\\Delta W = \\frac{m \\times a \\times h_{cg}}{L}",
        inputs: [
          { symbol: "m", value: "152.95", unit: "kg" },
          { symbol: "a", value: "1.5", unit: "m/s^2" },
          { symbol: "h_{cg}", value: "0.44", unit: "m" },
          { symbol: "L", value: "1.05", unit: "m" }
        ],
        substitution: "\\Delta W = \\frac{152.95 \\times 1.5 \\times 0.44}{1.05}",
        result: { value: 96.0, unit: "N" },
        unitDerivation: { from: "(kg \\times m/s^2 \\times m) / m", to: "N" },
        whyTriggered: "Suspension sizing and traction limits.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "vehicle_physics.py",
        function: "compute_weight_transfer()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "V-03",
        name: "CORNERING FORCE",
        formula: "F_y = \\frac{m v^2}{R}",
        inputs: [],
        whyTriggered: "Lateral dynamics and tire slip angles are not critical constraints for low-speed urban cargo delivery profiles.",
        sourceFile: "vehicle_physics.py",
        function: "calculate_cornering_force()",
        status: "NOT_USED"
      } as EngineeringOperation,
      {
        id: "V-04",
        name: "RIDE FREQUENCY",
        formula: "f_n = \\frac{1}{2\\pi} \\sqrt{\\frac{K_s}{m_s}}",
        inputs: [],
        whyTriggered: "Suspension comfort and eigenfrequency matching is handled by the L4 Chassis SDK, not the L5 gross sizing engine.",
        sourceFile: "suspension_physics.py",
        function: "calculate_ride_frequency()",
        status: "NOT_USED"
      } as EngineeringOperation,
      {
        id: "V-05",
        name: "ANTI-DIVE GEOMETRY",
        formula: "\\% \\text{Anti-Dive} = \\frac{h_{cg} \\tan(\\theta)}{L} \\times 100",
        inputs: [],
        whyTriggered: "Brake dive mitigation is a chassis kinematics concern bypassed for basic L5 longitudinal energy estimation.",
        sourceFile: "suspension_physics.py",
        function: "calculate_anti_dive()",
        status: "NOT_USED"
      } as EngineeringOperation,
      {
        id: "V-06",
        name: "STEERING TRAIL",
        formula: "t = \\frac{R_w \\sin(\\theta_R) - O}{\\cos(\\theta_R)}",
        inputs: [],
        whyTriggered: "Steering geometry (Rake and Trail) has no impact on total vehicle mass or battery capacity sizing.",
        sourceFile: "steering_physics.py",
        function: "calculate_trail()",
        status: "NOT_USED"
      } as EngineeringOperation
    ]
  },
  simulation: {
    sdks: {
      battery: "LIVE",
      motor: "DORMANT",
      thermal: "DORMANT",
      vehicleDynamics: "LEGACY/LIVE"
    },
    batterySdk: {
      model: "PyBaMM SPM",
      inputs: ["", "Lithium Ion", "SOC 100%"],
      outputs: [
        { name: "SOC", value: "85%", limit: "20%", status: "PASS" },
        { name: "Terminal Voltage", value: "49.2 V", limit: "42.0 V", status: "PASS" },
        { name: "Current", value: "22.8 A", limit: "40.0 A", status: "PASS" },
        { name: "Power", value: "1.12 kW", limit: "2.5 kW", status: "PASS" }
      ],
      status: "LIVE"
    },
    l2: {
      config: [
        { result: "City delivery", req: "City roads only", margin: "N/A", units: "-", model: "MissionBuilder", source: "USER_INTENT", verif: "PASS", val: "PASS", status: "VERIFIED" },
        { result: "45", req: "45", margin: "N/A", units: "°C", model: "Environment", source: "DEFAULT", verif: "PASS", val: "PASS", status: "VERIFIED" },
        { result: "16S 4P LFP", req: "48 V tier", margin: "N/A", units: "-", model: "Architecture", source: "L4_SELECTION", verif: "PASS", val: "PASS", status: "VERIFIED" }
      ],
      dynamics: [
        { result: "25", req: "25", margin: "0", units: "km/h", model: "1D Longitudinal", source: "USER_INTENT", verif: "PASS", val: "PASS", status: "VERIFIED" },
        { result: "0.6", req: "0.6", margin: "N/A", units: "m/s²", model: "DriveCycle", source: "DEFAULT", verif: "PASS", val: "PASS", status: "VERIFIED" },
        { result: "168.8", req: "< 200", margin: "15.6%", units: "N", model: "TractiveForce", source: "CALCULATION", verif: "PASS", val: "UNVERIFIED", status: "PARTIALLY VERIFIED" }
      ],
      electrical: [
        { result: "1.09", req: "< 2.0", margin: "45.5%", units: "kW", model: "Inverter", source: "CALCULATION", verif: "PASS", val: "PASS", status: "VERIFIED" },
        { result: "0.55", req: "< 1.0", margin: "45.0%", units: "C", model: "DemandTrace", source: "CALCULATION", verif: "PASS", val: "PASS", status: "VERIFIED" }
      ],
      battery: [
        { result: "16S 4P LFP", req: "16S 4P LFP", margin: "N/A", units: "-", model: "PyBaMM SPM", source: "BATTERY_SDK", verif: "PASS", val: "PASS", status: "VERIFIED" },
        { result: "51.2", req: "> 42", margin: "21.9%", units: "V", model: "PyBaMM SPM", source: "BATTERY_SDK", verif: "PASS", val: "PASS", status: "VERIFIED" },
        { result: "22.8", req: "< 40", margin: "43.0%", units: "A", model: "PyBaMM SPM", source: "BATTERY_SDK", verif: "PASS", val: "PASS", status: "VERIFIED" }
      ],
      motor: [
        { result: "2.19", req: "2.19", margin: "0", units: "kW", model: "Legacy Sizing", source: "MOTOR_PHYSICS", verif: "PASS", val: "PASS", status: "VERIFIED" }
      ],
      thermal: [
        { result: "22", req: "> 0", margin: "22", units: "°C", model: "Legacy Margin", source: "THERMAL_PHYSICS", verif: "PASS", val: "PASS", status: "VERIFIED" }
      ],
      range: [
        { result: "52", req: "50", margin: "4.0%", units: "km", model: "EnergyIntegration", source: "BATTERY_SDK", verif: "PASS", val: "PASS", status: "VERIFIED" },
        { result: "24.5", req: "< 30", margin: "18.3%", units: "Wh/km", model: "EnergyIntegration", source: "CALCULATION", verif: "PASS", val: "PASS", status: "VERIFIED" }
      ],
      checks: [
        { result: "20.2", req: "< 25", margin: "19.2%", units: "m", model: "CMVR Braking (60km/h)", source: "VEHICLE_PHYSICS", verif: "PASS", val: "PASS", status: "VERIFIED" },
        { result: "253.8", req: "N/A", margin: "N/A", units: "N", model: "Load Transfer", source: "VEHICLE_PHYSICS", verif: "PASS", val: "UNVERIFIED", status: "PARTIALLY VERIFIED" }
      ]
    }
  }
};