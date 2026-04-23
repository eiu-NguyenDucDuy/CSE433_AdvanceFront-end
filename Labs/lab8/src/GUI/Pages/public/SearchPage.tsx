import { useSearchParams } from "react-router-dom";
import type { ProductDataForHomePage } from "../../../models/ProductData";
import { useEffect, useState } from "react";
import { getFullProductList } from "../../../DAL/ProductService";
import ProductItem from "../../Components/ProductItem";

export default function SearchPage() {
  const [params] = useSearchParams();
  const keyword = params.get("q")?.toLowerCase() || "";

  const [productList, setProductList] = useState<ProductDataForHomePage[]>([]);

  useEffect(() => {
    getFullProductList().then(setProductList);
  }, []);

  const filteredProducts = !keyword
    ? productList
    : productList.filter((product) =>
        product.title.toLowerCase().includes(keyword),
      );

  return (
    <main>
      <div className="container">
        <h1 className="entry-title">
          <span>Kết quả tìm kiếm: "{keyword}"</span>
        </h1>

        <div className="row san-pham-group">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <div className="col-12 col-sm-6 col-md-3" key={item.id}>
                <ProductItem {...item} />
              </div>
            ))
          ) : (
            <p>Không tìm thấy sản phẩm nào.</p>
          )}
        </div>

        <div className="pagination-group">
          <ul className="pagination justify-content-center">
            <li className="page-item disabled">
              <a className="page-link">Trước</a>
            </li>
            <li className="page-item active">
              <a className="page-link">1</a>
            </li>
            <li className="page-item">
              <a className="page-link">Sau</a>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
