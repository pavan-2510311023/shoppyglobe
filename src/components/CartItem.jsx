import { useDispatch } from "react-redux";
import { removeFromCart, setQuantity } from "../redux/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  const increase = () => {
    dispatch(setQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const decrease = () => {
    if (item.quantity > 1) {
      dispatch(setQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };

  const remove = () => {
    dispatch(removeFromCart(item.id));
  };

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} width={50} />
      <div>
        <h4>{item.title}</h4>
        <p>${item.price}</p>
        <div>
          <button onClick={decrease}>-</button>
          <span>{item.quantity}</span>
          <button onClick={increase}>+</button>
        </div>
        <button onClick={remove}>Remove</button>
      </div>
    </div>
  );
}
