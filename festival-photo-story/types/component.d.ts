/** DOM selectors for the Festival Photo Story panel. These are not a network API. */
export type ControlId = "position" | "move" | "caption" | "save" | "layout" | "undo" | "export";
export type OutputId = "summary" | "prints" | "collage" | "status";
export type ComponentSlug = "festival-photo-story";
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
