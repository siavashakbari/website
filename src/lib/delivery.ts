export type Format = { id: string; label: string; name: string };
export type Card = { id: string; title: string; preview: string; formats: Format[] };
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
