import type { PromptInputs } from '../types';
import { getRealismBlock } from './shared';

/**
 * Commercial template — generates prompts for commercial/retail/hospitality visualisations.
 * Covers front panels, counter surfaces, and wall cladding.
 */
export function commercialTemplate(inputs: PromptInputs): string {
  const sections: string[] = [];

  sections.push(`## TASK
Replace the surface materials in this commercial interior image with the specified finishes below. Preserve the exact layout, camera angle, lighting, shadows, and every object in the scene. Do not add, remove, or reposition anything.`);

  const surfaces: string[] = [];

  if (inputs.cupboardCode) {
    surfaces.push(`- **Front Panels / Unit Facades**: Apply finish reference \`${inputs.cupboardCode}\`. Replace all visible panel fronts, reception desk fascias, shelving fronts, and cabinet doors. Maintain all edge details, divisions, and hardware positions.`);
  }

  if (inputs.worktopCode) {
    surfaces.push(`- **Counter / Work Surface**: Apply finish reference \`${inputs.worktopCode}\`. Replace all visible counter and work surfaces. Maintain edge profiles, thickness, and overhang. Scale texture naturally to the surface dimensions.`);
  }

  if (inputs.wallCode) {
    surfaces.push(`- **Wall Cladding / Feature Wall**: Apply finish reference \`${inputs.wallCode}\`. Replace all specified wall surfaces with this material. Maintain any panel joints, reveal lines, or architectural detailing.`);
  }

  if (surfaces.length > 0) {
    sections.push(`## SURFACE SPECIFICATIONS\n${surfaces.join('\n')}`);
  }

  sections.push(`## PRESERVATION RULES
- Keep the exact same camera angle and perspective
- Preserve all lighting conditions (ambient, accent, spotlights, signage lighting)
- Do not add or remove any objects (furniture, displays, signage, equipment)
- Maintain all architectural features (columns, bulkheads, ceiling grids)
- Keep flooring material unless specified above
- Preserve branding elements, signage, and display items
- Maintain glass, metalwork, and structural elements unchanged`);

  sections.push(`## TEXTURE SCALING
- Scale all textures to physically accurate proportions for commercial spaces
- Large panels: ensure texture continuity across wide surfaces
- Stone/solid surface: natural veining at counter-scale proportions
- Laminate/veneer: realistic grain direction and scale
- Ensure seamless application with no visible repetition across large surfaces`);

  sections.push(getRealismBlock(inputs.realismLevel));

  if (inputs.notes) {
    sections.push(`## ADDITIONAL NOTES\n${inputs.notes}`);
  }

  return sections.join('\n\n');
}
