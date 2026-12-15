// Bound speculative open-ended requests. Short responses let the browser
// switch offsets without waiting for a whole movie on a slow connection.
// Preserve explicit byte intervals, suffix reads and ordinary GET downloads.
export function videoReadRange(range: string | null): string | undefined {
  const open = range?.match(/^bytes=(\d+)-$/);
  if (!open) return range ?? undefined;
  const start = Number(open[1]);
  const end = start + 256 * 1024 - 1;
  return Number.isSafeInteger(end) ? "bytes=" + start + "-" + end : (range ?? undefined);
}
