export interface SimulationParams {
  sourceVoltage: number; // Vs
  satelliteResistance: number; // Rsat
  referenceResistance: number; // Rref
  separationTimes: Record<string, number>; // satId → time (s)
  faultySatellites: Set<string>; // sats that fail to separate
  timestep: number; // dt (s)
  totalTime: number; // simulation length
}

export interface SimulationSample {
  time: number;
  bracketColumnVoltages: number[];
  attachedSatellites: string[];
}
