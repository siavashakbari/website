// Custom upload codes can be reused after deletion. A replacement must start
// at the front rather than inherit a deleted upload's position.
export function galleryKey(item: { id: string; uniqueCode?: string; createdAt?: string }) {
  return item.id?.startsWith("custom-media-") && item.createdAt
    ? item.id + ":" + item.createdAt
    : item.id || item.uniqueCode || "";
}

export function applyGalleryOrder<T extends { id: string; createdAt?: string }>(
  items: T[],
  order?: string[],
): T[] {
  const positions = new Map((Array.isArray(order) ? order : []).map((key, index) => [key, index]));
  const unplaced: T[] = [];
  const arranged: T[] = [];
  for (const item of items) {
    const position = positions.get(galleryKey(item));
    if (position === undefined || arranged[position]) unplaced.push(item);
    else arranged[position] = item;
  }
  // Equal or absent timestamps retain the original inventory order.
  // Built-in items have synthetic scan times. Preserve their inventory sequence.
  const time = (item: T) =>
    item.id?.startsWith("custom-media-") ? Date.parse(item.createdAt ?? "") || 0 : 0;
  unplaced.sort((a, b) => time(b) - time(a));
  return unplaced.concat(arranged.filter(Boolean));
}

export function moveGalleryItem<T>(items: T[], from: number, to: number) {
  if (
    from === to ||
    !Number.isInteger(to) ||
    to < 0 ||
    to >= items.length ||
    !Number.isInteger(from) ||
    from < 0 ||
    from >= items.length
  )
    return items;
  const next = items.slice();
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}
