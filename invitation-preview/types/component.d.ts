/** DOM selectors for the Invitation Preview panel. These are not a network API. */
export type ControlId = "title" | "date" | "place";
export type OutputId = "summary" | "invite" | "title-out" | "date-out" | "place-out" | "status";
export type ComponentSlug = "invitation-preview";
export type FixtureAction = {kind: "click"; selector: string} | {kind: "value"; selector: string; value: string};
export interface ExampleScenario {
  component: ComponentSlug;
  title: string;
  description: string;
  actions: FixtureAction[];
  expected: {selector: string; text: string};
}
export interface InitialControlState {
  value: string | null;
  checked: boolean | null;
  disabled: boolean;
}
export interface InitialState {
  summary: string;
  status: string;
  controls: Partial<Record<ControlId, InitialControlState>>;
}
