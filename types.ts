
export enum TimeMode {
  DAY = '24H',
  WEEK = 'WEEK',
  MONTH = 'MONTH',
  YEAR = 'YEAR'
}

export interface AppSettings {
  mode: TimeMode;
  liquidColor: string;
  glowColor: string;
  isPinned: boolean;
  opacity: number;
  flowSpeed: number;
  // Added missing settings properties
  showGrid: boolean;
  isVertical: boolean;
}

export interface TimeData {
  cells: number;
  progress: number[];
  labels: string[];
}