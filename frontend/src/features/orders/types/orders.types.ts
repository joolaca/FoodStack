export type OrderItemInput = {
  menuItemId: string;
  quantity: number;
};

export type Order = {
  id?: string;
  status: string;
  restaurantId?: string;
  userId?: string;
  items?: Array<{
    id?: string;
    menuItemId: string;
    quantity: number;
    unitPrice?: number;
    lineTotal?: number;
    name?: string;
  }>;
  totalPrice?: number;
  createdAt?: string;
};
