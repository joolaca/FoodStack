import { RestaurantDetailsPageView } from "@/features/restaurants/components/RestaurantDetailsPageView";

export default async function RestaurantDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <RestaurantDetailsPageView restaurantId={id} />;
}
