import type { Phase } from '@/content/journey';

export const phaseColor: Record<Phase['number'], string> = {
  1: 'var(--base-a)',
  2: 'var(--base-c)',
  3: 'var(--base-g)',
  4: 'var(--base-t)',
};

export const statusLabel: Record<Phase['status'], string> = {
  done: 'Done',
  now: 'In progress',
  next: 'Up next',
};
