export type Availability = "En stock" | "Sur commande" | "Rupture de stock";

export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  photo: string;
  date: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  reference: string;
  category: string;
  price: number;
  description: string;
  availability: Availability;
  images: string[];
  reviews: Review[];
};

export type Category = {
  slug: string;
  name: string;
  image: string;
};

export type Store = {
  categories: Category[];
  products: Product[];
};
