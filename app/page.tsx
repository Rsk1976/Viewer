import { ExecutionSpine } from '../components/ExecutionSpine';
import { L6ToL5Handoff } from '../components/L6ToL5Handoff';
import { L5OrchestratorView } from '../components/L5OrchestratorView';
import { ConstantsMap } from '../components/ConstantsMap';
import { MassConvergence } from '../components/MassConvergence';
import { MotorPhysicsSection } from '../components/MotorPhysicsSection';
import { BatteryWaterfall } from '../components/BatteryWaterfall';
import { ControllerAndThermal } from '../components/ControllerAndThermal';
import { VehicleDynamicsMatrix } from '../components/VehicleDynamicsMatrix';
import { ComponentSection } from '../components/ComponentSection';
import { SDKSection } from '../components/SDKSection';
import { SimulationSection } from '../components/SimulationSection';
import { ElectronFunnelPill } from '../components/ElectronFunnelPill';
import { EngineeringVerdict } from '../components/EngineeringVerdict';
import { MasterArchitecturePipeline } from '../components/MasterArchitecturePipeline';

export default function Home() {
  return (
    <main className="min-h-screen font-sans bg-[#0a0f1c] text-text-dark">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a0f1c]/90 backdrop-blur-xl border-b border-[var(--color-border-dark)]">
        <div className="max-w-full mx-auto px-12 lg:px-24 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-[var(--color-text-dark)] rounded flex items-center justify-center">
              <svg className="w-5 h-5 text-[#0a0f1c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h1 className="text-lg font-semibold font-geist tracking-tight">ATMA Engineering Explorer</h1>
          </div>
        </div>
      </header>

      {/* Main Content - 3 Column Structure */}
      <div className="mx-auto w-full max-w-[1500px] px-8 pt-12 pb-32">
        <div className="grid grid-cols-[220px_minmax(0,760px)_minmax(0,300px)] gap-x-12 relative">
          {/* Left Column: Fixed Execution Spine */}
          <div className="col-start-1 col-end-2 relative">
            <div className="sticky top-24">
              <ExecutionSpine />
            </div>
          </div>

          {/* Center & Right Columns: Derivation & Evidence */}
          <div className="col-start-2 col-end-4 flex flex-col gap-y-8 relative">
            <MasterArchitecturePipeline />
            <L6ToL5Handoff />
            
            <L5OrchestratorView />
            <ConstantsMap />
            <MassConvergence />
            
            <MotorPhysicsSection />
            <BatteryWaterfall />
            <ControllerAndThermal />
            <VehicleDynamicsMatrix />
            
            <div className="text-xl font-sans leading-relaxed text-text-light/90 dark:text-text-dark/90 py-8 border-l-4 border-eng-blue/50 pl-6 my-4">
              <strong className="text-eng-blue">Engineering Hand-off:</strong> With the theoretical physics derived, we now filter the component catalog to select the actual BOM (Bill of Materials) parts that satisfy these L5 constraints.
            </div>
            
            <ComponentSection />
            
            <div className="text-xl font-sans leading-relaxed text-text-light/90 dark:text-text-dark/90 py-8 border-l-4 border-eng-blue/50 pl-6 my-4">
              <strong className="text-eng-blue">Validation Phase:</strong> The selected physical components are then injected into our 1D simulation SDKs to dynamically verify that the static physics assumptions hold true across complex drive cycles.
            </div>
            
            <SDKSection />
            <SimulationSection />
            <EngineeringVerdict />
          </div>
        </div>
      </div>
    </main>
  );
}
