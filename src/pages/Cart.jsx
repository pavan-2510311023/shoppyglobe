import React from "react";
import { useSelector } from "react-redux";
import { selectCartItems, selectCartTotal } from "../redux/cartSlice";
import CartItem from "../components/CartItem";

export default function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  if (items.length === 0) {
    return <h2>Your cart is empty 🛒</h2>;
  }

  return (
    <div>
      <h2>Your Shopping Cart</h2>
      <div>
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}
