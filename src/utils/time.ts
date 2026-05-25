export function millisecondsToSeconds(milliseconds: number): number {
  return Math.max(milliseconds, 0) / 1000;
}

export function formatDuration(totalSeconds: number): string {
  const safeSeconds = Math.max(Math.ceil(totalSeconds), 0);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;

  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}
