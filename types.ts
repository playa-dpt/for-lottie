export interface VITaskItem {
  id: string;
  text: string;
  completed: boolean;
  highlight?: boolean;
  priority?: 'High' | 'Normal';
}

export interface VITaskGroup {
  category: string;
  type: 'A' | 'B'; // A: Basic, B: Application
  items: VITaskItem[];
}

export interface VIProgressStats {
  total: number;
  completed: number;
  percentage: number;
  aCompleted: number;
  aTotal: number;
  bCompleted: number;
  bTotal: number;
}