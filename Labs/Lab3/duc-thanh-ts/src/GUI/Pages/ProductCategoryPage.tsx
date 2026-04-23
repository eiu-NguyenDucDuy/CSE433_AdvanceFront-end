import { useEffect, useState } from "react";
import { getProductListByCategoryId } from "../../DAL/ProductService";
import type { ProductDataForHomePage } from "../../models/ProductData";
import ProductItem from "../Components/ProductItem";
import Header from "../Components/Header";
import Navigation from "../Components/Nav";
import Breadcrumb from "../Components/Breadcrumb";
import Footer from "../Components/Footer";

export default function ProductCategory() {
  const categoryId = 1;
  const [productList, setProductList] = useState<ProductDataForHomePage[]>([]);

  useEffect(() => {
    getProductListByCategoryId(categoryId).then(setProductList);
  }, []);

  return (
    <div>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@4.5.3/dist/css/bootstrap.min.css"
        integrity="sha384-TX8t27EcRE3e/ihU7zmQxVncDAy5uIKz4rEkgIXeMed4M0jlfIDPvg6uqKI2xXr2"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href="https://stackpath.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css"
        integrity="sha384-wvfXpqpZZVQGK6TAh5PVlGOfQNHSoD2xbE+QkPxCAFlNEevoEH3Sl0sibVcOQVnN"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        id="blankslate-style-css"
        href="/assests/style.css"
        type="text/css"
        media="all"
      />

      <Header />
      <Navigation />
      <Breadcrumb />

      <main>
        <div className="container">
          <h1 className="entry-title">
            <span>Laptop cũ</span>
          </h1>
          <div className="row san-pham-group">
            {productList.map((item) => (
              <div className="col-12 col-sm-6 col-md-3" key={item.id}>
                <ProductItem
                  id={item.id}
                  thumbnail={item.thumbnail}
                  summary={item.summary}
                  title={item.title}
                  price={item.price}
                />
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

      <Footer />
    </div>
  );
}
