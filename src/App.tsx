import { useState, useCallback } from 'react';
import type { PromptInputs, RoomType, RealismLevel } from './types';
import { DEFAULT_INPUTS } from './config/roomOptions';
import { generatePrompt } from './templates';
import { RoomSelector } from './components/RoomSelector';
import { TextInput } from './components/TextInput';
import { TextAreaInput } from './components/TextAreaInput';
import { RealismToggle } from './components/RealismToggle';
import { PromptPreview } from './components/PromptPreview';

export default function App() {
  const [inputs, setInputs] = useState<PromptInputs>({ ...DEFAULT_INPUTS });
  const [generatedPrompt, setGeneratedPrompt] = useState('');

  /** Update a single input field */
  const updateField = useCallback(
    <K extends keyof PromptInputs>(field: K, value: PromptInputs[K]) => {
      setInputs((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  /** Generate the prompt from current inputs */
  const handleGenerate = useCallback(() => {
    const hasAnySurface =
      inputs.cupboardCode || inputs.worktopCode || inputs.wallCode;

    if (!hasAnySurface) {
      console.warn('[App] No surface codes entered — prompting user');
      setGeneratedPrompt(
        '⚠️ Please enter at least one surface reference code before generating.',
      );
      return;
    }

    const prompt = generatePrompt(inputs);
    setGeneratedPrompt(prompt);
    console.log('[App] Prompt generated successfully');
  }, [inputs]);

  /** Reset all inputs and clear the prompt */
  const handleReset = useCallback(() => {
    setInputs({ ...DEFAULT_INPUTS });
    setGeneratedPrompt('');
    console.log('[App] Form reset');
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold tracking-tight">
              Surface Prompt Generator
            </h1>
            <p className="text-xs text-zinc-500 mt-0.5">
              Interior visualisation prompts for ChatGPT
            </p>
          </div>
          <span className="text-xs text-zinc-600 bg-zinc-800/60 px-2 py-1 rounded">
            v1.0
          </span>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-3xl px-4 py-8 space-y-8">
        {/* Input form */}
        <section className="space-y-5">
          <RoomSelector
            value={inputs.roomType}
            onChange={(v: RoomType) => updateField('roomType', v)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <TextInput
              id="cupboard-code"
              label="Cupboard / Unit Ref"
              placeholder="e.g. OAK-2045"
              value={inputs.cupboardCode}
              onChange={(v) => updateField('cupboardCode', v)}
              optional
            />
            <TextInput
              id="worktop-code"
              label="Worktop / Counter Ref"
              placeholder="e.g. QUARTZ-310"
              value={inputs.worktopCode}
              onChange={(v) => updateField('worktopCode', v)}
              optional
            />
            <TextInput
              id="wall-code"
              label="Wall / Surface Ref"
              placeholder="e.g. TILE-WH-600"
              value={inputs.wallCode}
              onChange={(v) => updateField('wallCode', v)}
              optional
            />
          </div>

          <TextAreaInput
            id="notes"
            label="Custom Notes"
            placeholder="Additional instructions, e.g. 'Keep the wooden flooring but change the wall tiles to a herringbone pattern'"
            value={inputs.notes}
            onChange={(v) => updateField('notes', v)}
          />

          <RealismToggle
            value={inputs.realismLevel}
            onChange={(v: RealismLevel) => updateField('realismLevel', v)}
          />
        </section>

        {/* Action buttons */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleGenerate}
            className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 active:scale-[0.98] cursor-pointer"
          >
            Generate Prompt
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm font-medium text-zinc-400 transition hover:text-zinc-200 hover:border-zinc-600 cursor-pointer"
          >
            Reset
          </button>
        </div>

        {/* Prompt output */}
        <PromptPreview prompt={generatedPrompt} />

        {/* Usage hint */}
        {generatedPrompt && !generatedPrompt.startsWith('⚠️') && (
          <div className="rounded-lg bg-zinc-900/60 border border-zinc-800 p-4 text-xs text-zinc-500 space-y-1">
            <p className="font-medium text-zinc-400">How to use this prompt:</p>
            <ol className="list-decimal list-inside space-y-0.5">
              <li>Copy the prompt above</li>
              <li>Open ChatGPT and start a new conversation</li>
              <li>Upload your room photograph</li>
              <li>Paste the prompt and send</li>
            </ol>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-12">
        <div className="mx-auto max-w-3xl px-4 py-4 text-center text-xs text-zinc-600">
          Surface Prompt Generator — Client-side only. No data is stored or transmitted.
        </div>
      </footer>
    </div>
  );
}
