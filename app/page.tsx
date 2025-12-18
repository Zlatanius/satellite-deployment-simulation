"use client";

import ControlPanel from "@/ui/components/ControlPanel";
import ResultsTable from "@/ui/components/ResultsTable";
import { useSimulationRunner } from "@/ui/hooks/useSimulationRunner";
import { generateStack } from "@/sim";

export default function Home() {
  const sim = useSimulationRunner();

  function handleRun() {
    const stack = generateStack(2, 2, 3); // 2×2 stack, 3 high

    const params = {
      sourceVoltage: 5,
      satelliteResistance: 1000,
      referenceResistance: 1000,
      timestep: 0.1,
      totalTime: 5,
      separationTimes: {
        "SAT-4": 1.0,
        "SAT-5": 2.0,
      },
      faultySatellites: new Set(["SAT-5"]),
    };

    sim.run(stack, params);
  }

  return (
    <main style={{ padding: 24 }}>
      <h1>Satellite Separation Simulation</h1>

      <ControlPanel onRun={handleRun} />

      <ResultsTable data={sim.results} />
    </main>
  );
}
