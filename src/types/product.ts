export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  image?: string;
  icon: string;
  specifications: string[];
  featured?: boolean;
};
