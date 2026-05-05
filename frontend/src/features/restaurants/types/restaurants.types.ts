export type RestaurantMenuItem = {
  id?: string;
  name: string;
  description?: string;
  price: number;
};

export type Restaurant = {
  id?: string;
  name: string;
  description?: string;
  menu?: RestaurantMenuItem[];
};
