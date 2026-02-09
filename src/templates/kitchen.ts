import type { PromptInputs } from '../types';
import { getRealismBlock } from './shared';

/**
 * Kitchen template — generates prompts for kitchen visualisations.
 * Covers cupboard doors, worktops, and splashback/wall surfaces.
 */
export function kitchenTemplate(inputs: PromptInputs): string {
  const sections: string[] = [];

  sections.push(`## TASK
Replace the surface materials in this kitchen image with the specified finishes below. Preserve the exact layout, camera angle, lighting, shadows, and every object in the scene. Do not add, remove, or reposition anything.`);

  // Surface specifications
  const surfaces: string[] = [];

  if (inputs.cupboardCode) {
    surfaces.push(`- **Cupboard / Unit Doors**: Apply finish reference \`${inputs.cupboardCode}\`. Replace all visible cupboard and drawer fronts with this material. Maintain panel lines, handle positions, and edge profiles exactly.`);
  }

  if (inputs.worktopCode) {
    surfaces.push(`- **Worktop**: Apply finish reference \`${inputs.worktopCode}\`. Replace all visible worktop surfaces. Maintain edge detail, thickness, and overhang. Ensure the texture scales naturally to the surface area (approx. 600 mm depth, standard worktop proportions).`);
  }

  if (inputs.wallCode) {
    surfaces.push(`- **Splashback / Wall Surface**: Apply finish reference \`${inputs.wallCode}\`. Replace the splashback area between worktop and wall cabinets. If full wall is visible, extend the material across the entire wall surface. Maintain grout lines if tile-based.`);
  }

  if (surfaces.length > 0) {
    sections.push(`## SURFACE SPECIFICATIONS\n${surfaces.join('\n')}`);
  }

  sections.push(`## PRESERVATION RULES
- Keep the exact same camera angle and perspective
- Preserve all lighting conditions, highlights, and shadows
- Do not add or remove any objects (appliances, accessories, utensils)
- Maintain all architectural features (windows, doorways, ceiling lines)
- Keep the same floor material unless specified above
- Preserve reflections appropriate to the new materials`);

  sections.push(`## TEXTURE SCALING
- Scale all textures to physically accurate proportions
- Wood grain: natural scale relative to door/panel size
- Stone/quartz: natural veining scale relative to worktop area
- Tile: maintain realistic tile size and grout spacing
- Ensure seamless tiling with no visible repetition artifacts`);

  sections.push(getRealismBlock(inputs.realismLevel));

  if (inputs.notes) {
    sections.push(`## ADDITIONAL NOTES\n${inputs.notes}`);
  }

  return sections.join('\n\n');
}
