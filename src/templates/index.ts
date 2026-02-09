import type { PromptInputs, RoomType, TemplateFunction } from '../types';
import { kitchenTemplate } from './kitchen';
import { bathroomTemplate } from './bathroom';
import { commercialTemplate } from './commercial';
import { officeTemplate } from './office';
import { customTemplate } from './custom';

/** Registry mapping room types to their template functions */
const templateRegistry: Record<RoomType, TemplateFunction> = {
  kitchen: kitchenTemplate,
  bathroom: bathroomTemplate,
  commercial: commercialTemplate,
  office: officeTemplate,
  custom: customTemplate,
};

/**
 * Generates a structured prompt from user inputs using the appropriate template.
 * Logs generation details to the console for debugging.
 */
export function generatePrompt(inputs: PromptInputs): string {
  console.log('[PromptEngine] Generating prompt:', {
    roomType: inputs.roomType,
    hasCupboard: !!inputs.cupboardCode,
    hasWorktop: !!inputs.worktopCode,
    hasWall: !!inputs.wallCode,
    realismLevel: inputs.realismLevel,
  });

  const templateFn = templateRegistry[inputs.roomType];

  if (!templateFn) {
    console.error(`[PromptEngine] No template found for room type: ${inputs.roomType}`);
    return '⚠️ Error: No template found for the selected room type.';
  }

  const prompt = templateFn(inputs);

  console.log(`[PromptEngine] Prompt generated — ${prompt.length} characters`);
  return prompt;
}
