/** Supported room/project types */
export type RoomType = 'kitchen' | 'bathroom' | 'commercial' | 'office' | 'custom';

/** Realism level for generated prompts */
export type RealismLevel = 'standard' | 'ultra';

/** User inputs for prompt generation */
export interface PromptInputs {
  roomType: RoomType;
  cupboardCode: string;
  worktopCode: string;
  wallCode: string;
  notes: string;
  realismLevel: RealismLevel;
}

/** Configuration for a room type option */
export interface RoomOption {
  value: RoomType;
  label: string;
  description: string;
}

/** Template function signature */
export type TemplateFunction = (inputs: PromptInputs) => string;
