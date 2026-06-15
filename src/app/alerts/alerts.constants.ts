import { AlertCategory, AlertFilters, AlertSeverity, AlertStatus, AlertVisibility } from './alerts.models';

export const ALERT_CATEGORIES: AlertCategory[] = [
  'Water Supply Issue',
  'Power Cut',
  'Road Blockage',
  'Suspicious Activity',
  'Lost Pet',
  'Emergency Help',
  'Heavy Rain',
  'Fire/Safety',
  'Lift Not Working',
  'Parking Problem'
];

export const ALERT_SEVERITIES: AlertSeverity[] = ['Low', 'Medium', 'High', 'Emergency'];

export const ALERT_STATUSES: AlertStatus[] = ['Active', 'Resolved'];

export const ALERT_VISIBILITY: AlertVisibility[] = ['Society only', '1 km', '3 km', '5 km', 'Area public'];

export const DEFAULT_ALERT_FILTERS: AlertFilters = {
  severity: 'Any',
  area: 'All areas',
  status: 'Any'
};

export const CATEGORY_ICON: Record<AlertCategory, string> = {
  'Water Supply Issue': 'water_drop',
  'Power Cut': 'bolt',
  'Road Blockage': 'block',
  'Suspicious Activity': 'visibility',
  'Lost Pet': 'pets',
  'Emergency Help': 'sos',
  'Heavy Rain': 'thunderstorm',
  'Fire/Safety': 'local_fire_department',
  'Lift Not Working': 'elevator',
  'Parking Problem': 'local_parking'
};

