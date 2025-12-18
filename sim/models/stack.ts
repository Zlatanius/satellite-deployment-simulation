import { Satellite, Bracket } from "./satellite";

export interface StackConfig {
  satellites: Satellite[];
  brackets: Bracket[];
  columns: Column[];
}

export interface Column {
  id: number;
  // Mozda dodati redoslojed satelita
  satellitesIds: string[];
  bracketIds: string[];
}
