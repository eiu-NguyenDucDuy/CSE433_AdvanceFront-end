import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getFullProductList } from "../../../DAL/ProductService";
import { type ProductData } from "../../../models/ProductData";
import { useCart } from "../../../context/cart/useCart";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<ProductData | null>(null);
  const { dispatch } = useCart();

  useEffect(() => {
    if (!id) return;

    getFullProductList().then((products) => {
      const foundProduct = products.find((p) => p.id === Number(id));
      setProduct(foundProduct ?? null);
    });
  }, [id]);

  if (!product) {
    return (
      <div className="container text-center">
        <h2>Product not found</h2>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-5">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="img-fluid"
          />
        </div>
        <div className="col-md-7">
          <h1>{product.title}</h1>
          <p className="text-danger h4">{product.price} ₫</p>
          <button
            className="btn btn-primary"
            onClick={() => dispatch({ type: "ADD", payload: product })}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
