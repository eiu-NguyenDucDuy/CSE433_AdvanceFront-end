import { useEffect, useState } from "react";
import { getFullProductList } from "../../../DAL/ProductService";
import type { ProductDataForHomePage } from "../../../models/ProductData";
import ProductItem from "../../Components/ProductItem";

export default function ProductCategory() {
  const [productList, setProductList] = useState<ProductDataForHomePage[]>([]);

  useEffect(() => {
    getFullProductList().then(setProductList);
  }, []);

  return (
    <main>
      <div className="container">
        <h1 className="entry-title">
          <span>Laptop cũ</span>
        </h1>

        <div className="row san-pham-group">
          {productList.map((item) => (
            <div className="col-12 col-sm-6 col-md-3" key={item.id}>
              <ProductItem {...item} />
            </div>
          ))}
        </div>
        <div className="pagination-group">
          <ul className="pagination justify-content-center">
            <li className="page-item disabled">
              <a
                className="page-link"
                href="#"
                tabIndex={-1}
                aria-disabled="true"
              >
                Trước
              </a>
            </li>
            <li className="page-item active">
              <a className="page-link">1</a>
            </li>
            <li className="page-item disabled">
              <a className="page-link" href="#">
                Sau
              </a>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
