export type CreateRestaurantInput = {
    name: string;
    description?: string;
    menu?: Array<{
        name: string;
        description?: string;
        price: number;
    }>;
};
export type CreateRestaurantOverrides = Partial<CreateRestaurantInput>;
