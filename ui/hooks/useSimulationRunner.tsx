"use client";

import { useState } from "react";
import {
  runSimulation,
  SimulationParams,
  StackConfig,
  SimulationSample,
} from "@/sim";

export function useSimulationRunner() {
  const [results, setResults] = useState<SimulationSample[]>([]);
  const [running, setRunning] = useState(false);

  function run(config: StackConfig, params: SimulationParams) {
    setRunning(true);
    const data = runSimulation(config, params);
    setResults(data);
    setRunning(false);
  }

  return {
    run,
    results,
    running,
  };
}
