import type { PromptInputs } from '../types';
import { getRealismBlock } from './shared';

/**
 * Bathroom template — generates prompts for bathroom visualisations.
 * Covers vanity units, countertops, and wall/floor tile surfaces.
 */
export function bathroomTemplate(inputs: PromptInputs): string {
  const sections: string[] = [];

  sections.push(`## TASK
Replace the surface materials in this bathroom image with the specified finishes below. Preserve the exact layout, camera angle, lighting, shadows, and every object in the scene. Do not add, remove, or reposition anything.`);

  const surfaces: string[] = [];

  if (inputs.cupboardCode) {
    surfaces.push(`- **Vanity Unit / Cabinet Doors**: Apply finish reference \`${inputs.cupboardCode}\`. Replace all visible cabinet fronts, drawer faces, and vanity panels. Maintain handle positions, edge profiles, and panel divisions exactly.`);
  }

  if (inputs.worktopCode) {
    surfaces.push(`- **Countertop / Vanity Top**: Apply finish reference \`${inputs.worktopCode}\`. Replace the vanity countertop surface. Preserve basin cutout, tap positions, edge profile, and thickness. Scale texture naturally to the surface area.`);
  }

  if (inputs.wallCode) {
    surfaces.push(`- **Wall Tiles / Wall Panels**: Apply finish reference \`${inputs.wallCode}\`. Replace all visible wall tiling or panel surfaces. Maintain grout lines, tile pattern, and spacing if tile-based. If panel-based, maintain join lines and panel dimensions.`);
  }

  if (surfaces.length > 0) {
    sections.push(`## SURFACE SPECIFICATIONS\n${surfaces.join('\n')}`);
  }

  sections.push(`## PRESERVATION RULES
- Keep the exact same camera angle and perspective
- Preserve all lighting conditions, highlights, and shadows
- Do not add or remove any objects (mirrors, taps, towels, accessories)
- Maintain all sanitary ware exactly (WC, basin, bath, shower)
- Keep floor material unless specified above
- Preserve reflections and wet-surface appearance appropriate to materials
- Maintain glass panels, shower screens, and enclosures unchanged`);

  sections.push(`## TEXTURE SCALING
- Scale all textures to physically accurate proportions
- Tile: maintain realistic tile dimensions (e.g., 300×600 mm, 600×600 mm) with appropriate grout width
- Stone/marble: natural veining scale relative to surface area
- Wood-effect: natural grain scale relative to panel/door size
- Ensure seamless continuity with no repetition artifacts`);

  sections.push(getRealismBlock(inputs.realismLevel));

  if (inputs.notes) {
    sections.push(`## ADDITIONAL NOTES\n${inputs.notes}`);
  }

  return sections.join('\n\n');
}
