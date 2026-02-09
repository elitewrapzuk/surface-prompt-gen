import type { RealismLevel } from '../types';

/**
 * Returns the realism instruction block based on the selected level.
 */
export function getRealismBlock(level: RealismLevel): string {
  if (level === 'ultra') {
    return `## REALISM — ULTRA PHOTOREALISTIC
- Output must be indistinguishable from a professional photograph
- Apply physically accurate material rendering (PBR principles)
- Include realistic light interaction: reflections, refractions, caustics, ambient occlusion
- Maintain depth of field consistent with the original image
- Render micro-surface details: grain texture, slight imperfections, edge wear where appropriate
- Colour accuracy is critical — match specified material references precisely
- No stylisation, no artistic filters, no painterly effects
- Final output should look like it was shot with a professional DSLR camera`;
  }

  return `## REALISM — STANDARD
- Output should appear realistic and professional
- Apply accurate material rendering with correct colour representation
- Maintain consistent lighting and shadows
- Preserve natural appearance without stylisation
- Ensure materials look physically plausible in the scene`;
}
