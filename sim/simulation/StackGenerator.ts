import { Column, StackConfig } from "../models/stack";
import { Bracket, Satellite } from "../models/satellite";

export function generateStack(
  width: number,
  depth: number,
  height: number
): StackConfig {
  const satellites: Satellite[] = [];
  const brackets: Bracket[] = [];
  const columns: Column[] = [];

  const columnCount = width * depth;

  for (let i = 0; i < columnCount; i++) {
    columns.push({ id: i, satellitesIds: [], bracketIds: [] });
  }

  let satIndex = 0;

  for (let z = 0; z < height; z++) {
    for (let i = 0; i < columnCount; i++) {
      const satId = `SAT-${satIndex++}`;
      const satBrackets: string[] = [];

      for (let c = 0; c < 4; c++) {
        const bracketId = `${satId}-B${c}`;
        satBrackets.push(bracketId);

        const bracket: Bracket = {
          id: bracketId,
          satelliteId: satId,
          attached: true,
        };

        brackets.push(bracket);
        columns[i].bracketIds.push(bracketId); // Mislim da se columns trebaju skroz izbacit
      }

      satellites.push({
        id: satId,
        bracketIds: satBrackets as [string, string, string, string],
      });
    }
  }

  return { satellites, brackets, columns };
}
