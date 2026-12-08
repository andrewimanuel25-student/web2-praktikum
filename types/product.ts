export const CATEGORIES = [
  "Kuliner",
  "Kerajinan",
  "Fashion",
  "Aksesori",
  "Elektronik",
] as const;


export type Category = (typeof CATEGORIES)[number];

export type Product = {
          id: string;
          name: string;
          description: string;
          price: number;
          category: string;
};
