import type { RealismLevel } from '../types';

interface RealismToggleProps {
  value: RealismLevel;
  onChange: (value: RealismLevel) => void;
}

/** Toggle selector for realism level */
export function RealismToggle({ value, onChange }: RealismToggleProps) {
  return (
    <div>
      <span className="block text-sm font-medium text-zinc-300 mb-1.5">
        Realism Level
      </span>
      <div className="flex rounded-lg border border-zinc-700 overflow-hidden">
        <button
          type="button"
          onClick={() => onChange('standard')}
          className={`flex-1 px-4 py-2.5 text-sm font-medium transition cursor-pointer ${
            value === 'standard'
              ? 'bg-blue-600 text-white'
              : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Standard
        </button>
        <button
          type="button"
          onClick={() => onChange('ultra')}
          className={`flex-1 px-4 py-2.5 text-sm font-medium transition cursor-pointer ${
            value === 'ultra'
              ? 'bg-blue-600 text-white'
              : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Ultra Photorealistic
        </button>
      </div>
    </div>
  );
}
