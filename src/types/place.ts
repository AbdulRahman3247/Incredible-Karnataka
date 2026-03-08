export type PlaceCategory = "food" | "artisan" | "hidden";

export type Place = {
  id: string;
  name: string;
  subtitle: string;
  category: PlaceCategory;
  image: string;
  area: string;
};

