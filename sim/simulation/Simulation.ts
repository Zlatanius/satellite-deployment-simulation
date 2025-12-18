import { Bracket, BracketEvent, Satellite } from "../models/satellite";
import { Column, StackConfig } from "../models/stack";
import { SimulationParams } from "../models/simulation";
import { SimulationSample } from "../models/simulation";

function updateAttachments(
  satellites: Satellite[],
  time: number,
  separationTimes: Record<string, number>,
  faulty: Set<string>
) {
  satellites.forEach((sat) => {
    if (
      sat.attached &&
      separationTimes[sat.id] !== undefined &&
      time >= separationTimes[sat.id] &&
      !faulty.has(sat.id)
    ) {
      sat.attached = false;
    }
  });
}

function updateBrackets(
  brackets: Bracket[],
  time: number,
  events: BracketEvent[]
) {
  events.forEach((e) => {
    if (time >= e.time) {
      const b = brackets.find((b) => b.id === e.bracketId);
      if (b && e.shouldDetach) {
        b.attached = false;
      }
    }
  });
}

function parallelResistance(n: number, rsat: number): number {
  return n === 0 ? Infinity : rsat / n;
}

function columnResistance(
  column: Column,
  brackets: Bracket[],
  rsat: number
): number {
  const attachedCount = column.bracketIds.filter((id) =>
    brackets.find((b) => b.id === id && b.attached)
  ).length;

  return attachedCount === 0 ? Infinity : rsat / attachedCount;
}

function measureVoltage(vs: number, rref: number, rstack: number): number {
  return vs * (rstack / (rref + rstack));
}

function evaluateColumns(
  config: StackConfig,
  rsat: number,
  vs: number,
  rref: number
): number[] {
  return config.columns.map((col) => {
    const rstack = columnResistance(col, config.brackets, rsat);
    return measureVoltage(vs, rref, rstack);
  });
}

export function runSimulation(
  config: StackConfig,
  params: SimulationParams
): SimulationSample[] {
  const samples: SimulationSample[] = [];

  for (let t = 0; t <= params.totalTime; t += params.timestep) {
    updateAttachments(
      config.satellites,
      t,
      params.separationTimes,
      params.faultySatellites
    );

    samples.push({
      time: t,
      columnVoltages: evaluateColumns(config, params),
      attachedSatellites: config.satellites
        .filter((s) => s.attached)
        .map((s) => s.id),
    });
  }

  return samples;
}
