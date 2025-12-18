import { Bracket, Satellite } from "../models/satellite";
import { SimulationSample } from "../models/simulation";

export function detectFailedSeparations(
  samples: SimulationSample[],
  expectedTimes: Record<string, number>,
  threshold: number
): string[] {
  const failed: string[] = [];

  for (const [satId, tExp] of Object.entries(expectedTimes)) {
    const before = samples.find((s) => s.time < tExp);
    const after = samples.find((s) => s.time > tExp);

    if (!before || !after) continue;

    const delta = after.columnVoltages[0] - before.columnVoltages[0];

    if (Math.abs(delta) < threshold) {
      failed.push(satId);
    }
  }

  return failed;
}

export function satelliteSeparationState(
  sat: Satellite,
  brackets: Bracket[]
): "attached" | "partial" | "separated" {
  const attached = sat.bracketIds.filter((id) =>
    brackets.find((b) => b.id === id && b.attached)
  ).length;

  if (attached === 0) return "separated";
  if (attached === 4) return "attached";
  return "partial";
}
