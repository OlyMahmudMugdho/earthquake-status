export function getMagnitudeColor(mag: number) {
  if (mag >= 7) return { bg: '#dc2626', text: '#ffffff', ring: 'rgba(220, 38, 38, 0.3)' };
  if (mag >= 6) return { bg: '#ea580c', text: '#ffffff', ring: 'rgba(234, 88, 12, 0.3)' };
  if (mag >= 5) return { bg: '#d97706', text: '#ffffff', ring: 'rgba(217, 119, 6, 0.3)' };
  if (mag >= 4) return { bg: '#ca8a04', text: '#1f2937', ring: 'rgba(202, 138, 4, 0.3)' };
  if (mag >= 3) return { bg: '#65a30d', text: '#1f2937', ring: 'rgba(101, 163, 13, 0.3)' };
  if (mag >= 2) return { bg: '#16a34a', text: '#ffffff', ring: 'rgba(22, 163, 74, 0.3)' };
  return { bg: '#0d9488', text: '#ffffff', ring: 'rgba(13, 148, 136, 0.3)' };
}

export function getMagnitudeLabel(mag: number): string {
  if (mag >= 8) return 'Great';
  if (mag >= 7) return 'Major';
  if (mag >= 6) return 'Strong';
  if (mag >= 5) return 'Moderate';
  if (mag >= 4) return 'Light';
  if (mag >= 3) return 'Minor';
  return 'Micro';
}

export function getMagnitudeLabelColor(mag: number): string {
  if (mag >= 7) return '#dc2626';
  if (mag >= 6) return '#ea580c';
  if (mag >= 5) return '#d97706';
  if (mag >= 4) return '#ca8a04';
  if (mag >= 3) return '#65a30d';
  if (mag >= 2) return '#16a34a';
  return '#0d9488';
}

export function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  });
}

export function formatFullDate(timestamp: number): string {
  return new Date(timestamp).toLocaleString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  });
}

export function isRecent(timestamp: number): boolean {
  const oneHourAgo = Date.now() - 60 * 60 * 1000;
  return timestamp > oneHourAgo;
}

export function getAlertColor(alert: string): { bg: string; color: string } {
  switch (alert) {
    case 'red':
      return { bg: 'rgba(220, 38, 38, 0.2)', color: '#dc2626' };
    case 'orange':
      return { bg: 'rgba(234, 88, 12, 0.2)', color: '#ea580c' };
    case 'yellow':
      return { bg: 'rgba(202, 138, 4, 0.2)', color: '#ca8a04' };
    default:
      return { bg: 'rgba(22, 163, 74, 0.2)', color: '#16a34a' };
  }
}
