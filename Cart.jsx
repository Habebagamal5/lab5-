import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, increaseQty, decreaseQty } = useContext(CartContext);

  if (cart.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.map((item) => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <h3>{item.title}</h3>
          <p>Price: ${item.price}</p>
          <div>
            <button onClick={() => decreaseQty(item.id)} disabled={item.qty === 1}>
              -
            </button>
            <span style={{ margin: "0 10px" }}>{item.qty}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cart;
