export type Operation = "+" | "-" | "×" | "÷";

export interface PlayerAssignment {
  number: number;
  isFake: boolean;
}

export interface Round {
  assignments: PlayerAssignment[];
  operation: Operation;
}

export interface GameData {
  lockCode: number[];
  rounds: Round[];
}

export type Phase =
  | "setup"
  | "ready"
  | "number"
  | "combine"
  | "result"
  | "lock"
  | "win";

export interface PlayerStyle {
  accent: string;
  bg: string;
  text: string;
  border: string;
}
