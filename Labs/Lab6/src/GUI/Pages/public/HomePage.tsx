import NewsBlock from "../../Components/NewsBlock";
import ProductBlock from "../../Components/ProductBlock";
import Slogan from "../../Components/Slogan";

export default function HomePage() {
  return (
    <div className="home blog">
      <main className="">
        <Slogan />
        <div className="container">
          <ProductBlock categoryId={1} categoryName="Sản phẩm ưa chuộng" />

          <div className="loi-cam-on">
            Vi tính <b>ĐỨC THÀNH</b> xin cảm ơn Quý khách đã tin tưởng và sử
            dụng sản phẩm của chúng tôi
          </div>

          <ProductBlock categoryId={1} categoryName="Laptop" />
          <ProductBlock categoryId={1} categoryName="MÁY BỘ" />
          <ProductBlock categoryId={1} categoryName="MÀN HÌNH" />
        </div>

        <div className="news">
          <NewsBlock categoryId={1} categoryName="TIN TỨC" />
        </div>
      </main>
    </div>
  );
}
