import CartClient from "./_components/cart-client-form";

interface CartPageProps {
  searchParams: Promise<{
    success?: string;
    canceled?: string;
    orderId?: string;
  }>;
}

const CartPage = async ({ searchParams }: CartPageProps) => {
  const params = await searchParams;

  return (
    <div className="mt-20">
      <CartClient searchParams={params} />
    </div>
  );
};

export default CartPage;
