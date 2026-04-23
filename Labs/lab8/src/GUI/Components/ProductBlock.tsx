import { useEffect, useState } from "react";
import { getProductListByCategoryId } from "../../DAL/ProductService";
//import type { ProductBlockData } from "../../models/ProductCategoryData";
import type { ProductDataForHomePage } from "../../models/ProductData";
import ProductItem from "./ProductItem";

type Props = {
  categoryId: number;
  categoryName: string;
};

export default function ProductBlock({ categoryId, categoryName }: Props) {
  const [productList, setProductList] = useState<ProductDataForHomePage[]>([]);

  useEffect(() => {
    getProductListByCategoryId(categoryId).then(setProductList);
  }, [categoryId]);

  return (
    <div className="san-pham-group mt-25">
      <div className="title-background">
        <h2>{categoryName}</h2>
      </div>

      <div className="row">
        {productList.map((item) => (
          <div className="col-6 col-sm-6 col-md-3" key={item.id}>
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
    </div>
  );
}
