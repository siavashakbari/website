export type Format = { id: string; label: string; name: string };
export type Card = {
  mode?: "files" | "color" | "invoice";
  hex?: string;
  id: string;
  title: string;
  preview: string;
  formats: Format[];
};
export type Brand = {
  id: string;
  name: string;
  username: string;
  logo: string;
  cards: Card[];
  version: number;
};
export const portal = "/Assets-Delivery";
export const adminEndpoint = "/api/assets-delivery";

const displayOrder = { files: 0, color: 1, invoice: 2 };

export function clientCards(cards: Card[]) {
  return [...cards].sort(
    (a, b) => displayOrder[a.mode ?? "files"] - displayOrder[b.mode ?? "files"],
  );
}

export function downloadNotice(brand: Brand, id: string) {
  for (const card of brand.cards) {
    const format = card.formats.find((item) => item.id === id);
    if (format) {
      return [
        card.mode === "invoice" ? "Invoice download" : "Asset download",
        `Client: ${brand.name} (${brand.username})`,
        `Item: ${card.title}`,
        `File: ${format.name}`,
      ].join("\n");
    }
  }
}

export function colorCodes(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const max = Math.max(r, g, b);
  const percentages = [r, g, b].map((value) => (max ? Math.round((1 - value / max) * 100) : 0));
  percentages.push(Math.round((1 - max / 255) * 100));
  return {
    HEX: hex,
    RGB: "rgb(" + [r, g, b].join(", ") + ")",
    CMYK: percentages.map((v) => v + "%").join(", "),
  };
}
