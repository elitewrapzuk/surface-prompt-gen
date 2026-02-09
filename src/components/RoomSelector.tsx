import type { RoomType } from '../types';
import { ROOM_OPTIONS } from '../config/roomOptions';

interface RoomSelectorProps {
  value: RoomType;
  onChange: (value: RoomType) => void;
}

/** Dropdown selector for room/project type */
export function RoomSelector({ value, onChange }: RoomSelectorProps) {
  return (
    <div>
      <label
        htmlFor="room-type"
        className="block text-sm font-medium text-zinc-300 mb-1.5"
      >
        Room / Project Type
      </label>
      <select
        id="room-type"
        value={value}
        onChange={(e) => onChange(e.target.value as RoomType)}
        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      >
        {ROOM_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label} — {opt.description}
          </option>
        ))}
      </select>
    </div>
  );
}
