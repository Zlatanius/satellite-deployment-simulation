export interface Satellite {
  id: string;
  bracketIds: [string, string, string, string];
  //mozda dodati koji je satelit iznad
}

export interface Bracket {
  id: string;
  satelliteId: string;
  attached: boolean;
}

export interface BracketEvent {
  bracketId: string;
  time: number;
  shouldDetach: boolean;
}
