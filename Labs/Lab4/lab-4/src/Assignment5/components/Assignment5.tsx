import { useReducer } from "react";
import { cartReducer } from "../reducers/cartReducer";
import { products } from "../data/products";

export default function Assignment5() {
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

      {/* Style Shopping Cart section using Tailwind */}
      <div className="border border-black p-4 mt-5">
        <h2 className="mb-4 text-lg">Shopping Cart</h2>

        {cart.length === 0 && (
          <p className="italic text-gray-500">Cart is empty</p>
        )}

        {cart.map((item) => (
          <div
            key={item.id}
            className="border border-black p-2 mb-3 flex items-center"
          >
            <div className="mr-8">
              {item.name} - ${item.price} x {item.quantity}
            </div>

            <div className="flex items-center">
              <button
                className="border border-black px-2 py-1 mr-2"
                onClick={() => dispatch({ type: "Remove", id: item.id })}
              >
                Remove
              </button>

              <div className="flex">
                <button
                  className="border border-black px-2 py-1"
                  onClick={() => dispatch({ type: "Increase", id: item.id })}
                >
                  +
                </button>
                <button
                  className="border border-black px-2 py-1 ml-1"
                  onClick={() => dispatch({ type: "Decrease", id: item.id })}
                >
                  -
                </button>
              </div>
            </div>
          </div>
        ))}

        <p className="mt-3 font-normal">Total: ${total}</p>

        {cart.length > 0 && (
          <button
            className="mt-3 border border-gray-500 px-3 py-2"
            onClick={() => dispatch({ type: "Clear" })}
          >
            Clear Cart
          </button>
        )}
      </div>
    </div>
  );
}
