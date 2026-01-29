export interface ChecklistItem {
  id: string;
  label: string;
  category: 'Psychology' | 'Technical' | 'Risk';
  checked: boolean;
}

export interface Trade {
  id: string;
  pair: string;
  time: string;
  type: 'Buy' | 'Sell';
  entry: number;
  exit: number;
  rr: number;
  result: 'Win' | 'Loss' | 'BE';
  pnl: number;
}

export interface CalculatorState {
  entry: string;
  sl: string;
  tp: string;
  balance: string;
  riskPercent: string;
}

export enum Tab {
  Checklist = 'Checklist',
  Journal = 'Journal',
  Analytics = 'Analytics'
}