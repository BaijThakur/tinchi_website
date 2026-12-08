import type { Metadata } from "next";
import { products } from "@/data/products";
import { Container } from "@/components/common/Container";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Your Cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <Container className="py-12 sm:py-16">
      <h1 className="text-brown text-5xl font-semibold">Your cart</h1>
      <div className="mt-10">
        <CartView products={products} />
      </div>
    </Container>
  );
}
