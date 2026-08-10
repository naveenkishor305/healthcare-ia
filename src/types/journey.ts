export type JourneyStepType =
  | "start"
  | "action"
  | "decision"
  | "screen"
  | "system"
  | "end";

export interface JourneyStep {
  id: string;
  type: JourneyStepType;
  label: string;
  description?: string;
  screenId?: string;
  moduleId?: string;
  roleId?: string;
  nextStepIds?: string[];
}

export interface UserJourney {
  id: string;
  name: string;
  description: string;
  roleId: string;
  steps: JourneyStep[];
}
