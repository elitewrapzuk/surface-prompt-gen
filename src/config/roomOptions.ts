import type { RoomOption } from '../types';

/** Available room type options */
export const ROOM_OPTIONS: RoomOption[] = [
  { value: 'kitchen', label: 'Kitchen', description: 'Kitchen units, worktops, splashbacks' },
  { value: 'bathroom', label: 'Bathroom', description: 'Vanity units, tiles, wall panels' },
  { value: 'commercial', label: 'Commercial', description: 'Reception, retail, hospitality surfaces' },
  { value: 'office', label: 'Office', description: 'Desks, partitions, wall cladding' },
  { value: 'custom', label: 'Custom Room', description: 'Define your own room and surfaces' },
];

/** Default prompt inputs */
export const DEFAULT_INPUTS = {
  roomType: 'kitchen' as const,
  cupboardCode: '',
  worktopCode: '',
  wallCode: '',
  notes: '',
  realismLevel: 'ultra' as const,
};
