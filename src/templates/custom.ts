import type { PromptInputs } from '../types';
import { getRealismBlock } from './shared';

/**
 * Custom template — flexible template for any room type.
 * Uses generic surface labels that the user contextualises via notes.
 */
export function customTemplate(inputs: PromptInputs): string {
  const sections: string[] = [];

  sections.push(`## TASK
Replace the surface materials in this interior image with the specified finishes below. Preserve the exact layout, camera angle, lighting, shadows, and every object in the scene. Do not add, remove, or reposition anything.`);

  const surfaces: string[] = [];

  if (inputs.cupboardCode) {
    surfaces.push(`- **Primary Surface (Cupboards / Panels / Units)**: Apply finish reference \`${inputs.cupboardCode}\`. Replace all primary vertical surfaces (doors, panels, fascias) with this material. Maintain all edge details, divisions, and hardware.`);
  }

  if (inputs.worktopCode) {
    surfaces.push(`- **Secondary Surface (Worktops / Counters / Desks)**: Apply finish reference \`${inputs.worktopCode}\`. Replace all horizontal work surfaces with this material. Maintain edge profiles, thickness, and proportions. Scale texture naturally.`);
  }

  if (inputs.wallCode) {
    surfaces.push(`- **Wall / Background Surface**: Apply finish reference \`${inputs.wallCode}\`. Replace wall or background surfaces with this material. Maintain architectural detailing, panel joints, and trim.`);
  }

  if (surfaces.length > 0) {
    sections.push(`## SURFACE SPECIFICATIONS\n${surfaces.join('\n')}`);
  }

  sections.push(`## PRESERVATION RULES
- Keep the exact same camera angle and perspective
- Preserve all lighting conditions, highlights, and shadows
- Do not add or remove any objects from the scene
- Maintain all architectural features unchanged
- Keep all non-specified surfaces exactly as they appear
- Preserve reflections appropriate to new materials`);

  sections.push(`## TEXTURE SCALING
- Scale all textures to physically accurate proportions
- Maintain natural grain direction where applicable
- Ensure seamless tiling with no visible repetition
- Match texture scale to real-world surface dimensions`);

  sections.push(getRealismBlock(inputs.realismLevel));

  if (inputs.notes) {
    sections.push(`## ADDITIONAL NOTES\n${inputs.notes}`);
  }

  return sections.join('\n\n');
}
