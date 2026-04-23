import { useReducer } from "react";
import { cartReducer } from "../reducers/cartReducer";
import { products } from "../data/products";
import "../Assignment2.css";

export default function Assignment2() {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container">
      <div className="products">
        <h2>Products</h2>
        {products.map((item) => (
          <div key={item.id} className="product">
            <div className="item-title">
              {item.name} - ${item.price}
            </div>
            <div className="item-actions">
              <button onClick={() => dispatch({ type: "Add", product: item })}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="shopping-cart">
        <h2>Shopping Cart</h2>

        {cart.length === 0 && <p>Cart is empty</p>}

        {cart.map((item) => (
          <div className="cart" key={item.id}>
            <div className="item-title">
              {item.name} - ${item.price} x {item.quantity}
            </div>
            <div className="item-actions">
              <button onClick={() => dispatch({ type: "Remove", id: item.id })}>
                Remove
              </button>
              <span className="qty-buttons">
                <button
                  onClick={() => dispatch({ type: "Increase", id: item.id })}
                >
                  +
                </button>
                <button
                  onClick={() => dispatch({ type: "Decrease", id: item.id })}
                >
                  -
                </button>
              </span>
            </div>
          </div>
        ))}

        <h3>Total: ${total}</h3>

        {cart.length > 0 && (
          <button onClick={() => dispatch({ type: "Clear" })}>
            Clear Cart
          </button>
        )}
      </div>
    </div>
  );
}
