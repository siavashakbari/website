export type Resource = {
  id: string;
  name: string;
  url: string | null;
  description: string;
  tags: string[];
  created_at: string;
};

export const resourceLimits = { name: 2048, description: 12000, tags: 1000, search: 300 };
