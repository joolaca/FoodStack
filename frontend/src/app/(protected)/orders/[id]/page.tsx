import { OrderDetailsPageView } from "@/features/orders/components/OrderDetailsPageView";

export default async function OrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderDetailsPageView orderId={id} />;
}
