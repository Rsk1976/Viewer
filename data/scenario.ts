import { EngineeringOperation } from '../components/ForensicFormulaCard';

export const scenario = {
  intent: {
    humanStatement: "A 200kg gross weight scooter capable of hauling 50kg payloads up a 5% grade at 20km/h."
  },
  l6ToL5: {
    marketingClaims: [],
    engineeringContracts: [],
    mappings: [
      { source: "Intent", consumer: "Engine", field: "Max Grade", value: "5%" }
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
        { id: 1, delta: "41" },
        { id: 2, delta: "6.9" },
        { id: 3, delta: "1.1" }
      ],
      steps: [
        { title: "Initial Mass", math: "m_0 = 150 \\text{ kg (Chassis)} + 50 \\text{ kg (Payload)}", result: "200 kg" }
      ],
      finalMass: "249.25 kg",
      error: "0.5 kg"
    },
    motorOperations: [
      {
        id: "M-01",
        name: "ROLLING RESISTANCE",
        formula: "F_{Ro} = C_{rr} \\times m \\times g",
        inputs: [
          { symbol: "C_{rr}", value: "0.015", unit: "dl" },
          { symbol: "m", value: "249.25", unit: "kg" },
          { symbol: "g", value: "9.81", unit: "m/s^2" }
        ],
        substitution: "F_{Ro} = 0.015 \\times 249.25 \\times 9.81",
        result: { value: 36.6, unit: "N" },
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
          { symbol: "m", value: "249.25", unit: "kg" },
          { symbol: "g", value: "9.81", unit: "m/s^2" },
          { symbol: "\\alpha", value: "5", unit: "%" }
        ],
        substitution: "F_{St} = 249.25 \\times 9.81 \\times \\sin(2.86^\\circ)",
        result: { value: 122.2, unit: "N" },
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
          { symbol: "C_d", value: "0.9", unit: "dl" },
          { symbol: "A", value: "0.6", unit: "m^2" },
          { symbol: "v", value: "5.5", unit: "m/s" }
        ],
        substitution: "F_L = 0.5 \\times 1.225 \\times 0.9 \\times 0.6 \\times 5.5^2",
        result: { value: 10.0, unit: "N" },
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
          { symbol: "F_{Ro}", value: "36.6", unit: "N" },
          { symbol: "F_{St}", value: "122.2", unit: "N" },
          { symbol: "F_L", value: "10.0", unit: "N" }
        ],
        substitution: "F_W = 36.6 + 122.2 + 10.0",
        result: { value: 168.8, unit: "N" },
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
          { symbol: "F_W", value: "168.8", unit: "N" },
          { symbol: "v", value: "5.5", unit: "m/s" },
          { symbol: "\\eta_{drive}", value: "0.85", unit: "dl" }
        ],
        substitution: "P_W = \\frac{168.8 \\times 5.5}{0.85}",
        result: { value: 1.09, unit: "kW" },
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
          { symbol: "P_W", value: "1.09", unit: "kW" },
          { symbol: "K_{peak}", value: "2.0", unit: "dl" }
        ],
        substitution: "P_{peak} = 1.09 \\times 2.0",
        result: { value: 2.19, unit: "kW" },
        unitDerivation: { from: "kW \\times dl", to: "kW" },
        whyTriggered: "Overtaking and launch transient sizing.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "motor.py",
        function: "compute_peak_power()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation
    ],
    batteryOperations: [
      {
        id: "B-01",
        name: "CMVR LOOKUP",
        formula: "E_{base\\_raw} = \\text{Lookup}(CMVR\\_CONSUMPTION, P_{peak}) \\times R",
        inputs: [
          { symbol: "P_{peak}", value: "2.19", unit: "kW" },
          { symbol: "R", value: "50", unit: "km" }
        ],
        substitution: "E_{base\\_raw} = 24.5 \\times 50",
        result: { value: 1.23, unit: "kWh" },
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
        name: "USABLE ENERGY REQUIRED",
        formula: "E_{usable} = \\frac{E_{base\\_raw}}{\\eta_{pack} \\times \\eta_{inv}}",
        inputs: [
          { symbol: "E_{base\\_raw}", value: "1.23", unit: "kWh" },
          { symbol: "\\eta_{pack}", value: "0.95", unit: "dl" },
          { symbol: "\\eta_{inv}", value: "0.92", unit: "dl" }
        ],
        substitution: "E_{usable} = \\frac{1.23}{0.95 \\times 0.92}",
        result: { value: 1.41, unit: "kWh" },
        unitDerivation: { from: "kWh / (dl \\times dl)", to: "kWh" },
        whyTriggered: "Accounts for real-world inefficiencies.",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "battery.py",
        function: "compute_usable_energy()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation,
      {
        id: "B-03",
        name: "GROSS PACK CAPACITY",
        formula: "E_{gross} = \\frac{E_{usable}}{DOD_{max}}",
        inputs: [
          { symbol: "E_{usable}", value: "1.41", unit: "kWh" },
          { symbol: "DOD_{max}", value: "0.85", unit: "dl" }
        ],
        substitution: "E_{gross} = \\frac{1.41}{0.85}",
        result: { value: 1.66, unit: "kWh" },
        unitDerivation: { from: "kWh / dl", to: "kWh" },
        whyTriggered: "Prevents deep discharge degradation (DOD buffer).",
        validation: { units: "PASS", numeric: "PASS", source: "VERIFIED" },
        sourceFile: "battery.py",
        function: "compute_gross_capacity()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation
    ],
    controllerOperations: [
      {
        id: "C-01",
        name: "MCU TIER SELECTION",
        formula: "\\text{Tier} = \\text{Lookup}(MCU\\_TIERS, P_{peak})",
        inputs: [
          { symbol: "P_{peak}", value: "2.19", unit: "kW" }
        ],
        substitution: "\\text{Tier} = \\text{Lookup}(> 1.44 \\text{ kW and } \\le 2.4 \\text{ kW})",
        result: { value: 48, unit: "V (Tier 2)" },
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
          { symbol: "\\text{Limit}", value: "120", unit: "^{\\circ}\\text{C}" },
          { symbol: "T_{ambient}", value: "45", unit: "^{\\circ}\\text{C}" },
          { symbol: "\\Delta T_{rise}", value: "53", unit: "^{\\circ}\\text{C}" }
        ],
        substitution: "T_{margin} = 120 - 45 - 53",
        result: { value: 22, unit: "^{\\circ}\\text{C}" },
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
          { symbol: "v", value: "16.67", unit: "m/s" },
          { symbol: "\\mu", value: "0.7", unit: "dl" },
          { symbol: "g", value: "9.81", unit: "m/s^2" }
        ],
        substitution: "d = \\frac{16.67^2}{2 \\times 0.7 \\times 9.81}",
        result: { value: 20.2, unit: "m" },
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
          { symbol: "m", value: "249.25", unit: "kg" },
          { symbol: "a", value: "2.5", unit: "m/s^2" },
          { symbol: "h_{cg}", value: "0.55", unit: "m" },
          { symbol: "L", value: "1.35", unit: "m" }
        ],
        substitution: "\\Delta W = \\frac{249.25 \\times 2.5 \\times 0.55}{1.35}",
        result: { value: 253.8, unit: "N" },
        unitDerivation: { from: "(kg \\times m/s^2 \\times m) / m", to: "N" },
        whyTriggered: "Suspension sizing and traction limits.",
        validation: { units: "UNVERIFIED", numeric: "UNVERIFIED", source: "TRACEABILITY_GAP" },
        sourceFile: "vehicle_physics.py",
        function: "compute_weight_transfer()",
        status: "ACTUAL",
        isBranch: false
      } as EngineeringOperation
    ]
  },
  simulation: {
    batterySdk: {
      model: "PyBaMM SPM",
      inputs: ["", "Lithium Ion", "SOC 100%"],
      outputs: [
        { name: "Max Temp", value: "45 °C", limit: "60 °C", status: "PASS" }
      ],
      status: "PASS"
    }
  }
};