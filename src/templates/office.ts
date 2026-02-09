import type { PromptInputs } from '../types';
import { getRealismBlock } from './shared';

/**
 * Office template — generates prompts for office/workspace visualisations.
 * Covers desk surfaces, partitions/panels, and wall finishes.
 */
export function officeTemplate(inputs: PromptInputs): string {
  const sections: string[] = [];

  sections.push(`## TASK
Replace the surface materials in this office interior image with the specified finishes below. Preserve the exact layout, camera angle, lighting, shadows, and every object in the scene. Do not add, remove, or reposition anything.`);

  const surfaces: string[] = [];

  if (inputs.cupboardCode) {
    surfaces.push(`- **Storage Units / Partitions**: Apply finish reference \`${inputs.cupboardCode}\`. Replace all visible cabinet fronts, credenza panels, partition surfaces, and storage unit doors. Maintain all hardware, divisions, and edge detailing.`);
  }

  if (inputs.worktopCode) {
    surfaces.push(`- **Desk / Work Surface**: Apply finish reference \`${inputs.worktopCode}\`. Replace all visible desk tops and work surfaces. Maintain cable management cutouts, edge banding, thickness, and surface area proportions. Scale texture naturally.`);
  }

  if (inputs.wallCode) {
    surfaces.push(`- **Wall Finish / Feature Panel**: Apply finish reference \`${inputs.wallCode}\`. Replace specified wall surfaces or feature panels. Maintain any acoustic panel patterns, join lines, or architectural trim.`);
  }

  if (surfaces.length > 0) {
    sections.push(`## SURFACE SPECIFICATIONS\n${surfaces.join('\n')}`);
  }

  sections.push(`## PRESERVATION RULES
- Keep the exact same camera angle and perspective
- Preserve all lighting conditions (overhead panels, task lighting, natural light)
- Do not add or remove any objects (monitors, chairs, phones, stationery)
- Maintain all architectural features (columns, ceiling tiles, window frames)
- Keep flooring/carpet unless specified above
- Preserve all technology, cabling, and equipment exactly
- Maintain glass partitions and door frames unchanged`);

  sections.push(`## TEXTURE SCALING
- Scale all textures to physically accurate proportions for office furniture
- Desk surfaces: approx. 1200–1800 mm wide, maintain grain direction
- Partition panels: maintain realistic panel module dimensions
- Laminate/veneer: natural scale with appropriate grain pattern
- Ensure seamless application with no repetition artifacts`);

  sections.push(getRealismBlock(inputs.realismLevel));

  if (inputs.notes) {
    sections.push(`## ADDITIONAL NOTES\n${inputs.notes}`);
  }

  return sections.join('\n\n');
}
