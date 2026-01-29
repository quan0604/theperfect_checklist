import { ChecklistItem, Trade } from './types';

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  // Psychology
  { id: '1', label: 'Am I in a calm emotional state?', category: 'Psychology', checked: false },
  { id: '2', label: 'Accept the risk of loss before entry?', category: 'Psychology', checked: false },
  // Technical
  { id: '3', label: 'Trading with the higher timeframe trend?', category: 'Technical', checked: false },
  { id: '4', label: 'Key support/resistance level identified?', category: 'Technical', checked: false },
  { id: '5', label: 'Clear invalidation point (Stop Loss)?', category: 'Technical', checked: false },
  { id: '6', label: 'Volume confirmation?', category: 'Technical', checked: false },
  // Risk
  { id: '7', label: 'Is R:R greater than 2:1?', category: 'Risk', checked: false },
  { id: '8', label: 'Position size calculated correctly?', category: 'Risk', checked: false },
];

export const RECENT_TRADES: Trade[] = [
  { id: 't1', pair: 'AUD/CAD', time: '10:45 AM', type: 'Buy', entry: 0.88502, exit: 0.88900, rr: 2.4, result: 'Win', pnl: 450.00 },
  { id: 't2', pair: 'EUR/USD', time: '09:30 AM', type: 'Sell', entry: 1.08200, exit: 1.08450, rr: 1.0, result: 'Loss', pnl: -200.00 },
  { id: 't3', pair: 'GBP/JPY', time: 'Yesterday', type: 'Buy', entry: 182.40, exit: 183.10, rr: 3.1, result: 'Win', pnl: 920.50 },
  { id: 't4', pair: 'XAU/USD', time: 'Yesterday', type: 'Sell', entry: 2045.50, exit: 2042.00, rr: 1.5, result: 'Win', pnl: 150.00 },
  { id: 't5', pair: 'USD/CAD', time: '2 days ago', type: 'Buy', entry: 1.3450, exit: 1.3420, rr: 0.8, result: 'Loss', pnl: -180.00 },
];
