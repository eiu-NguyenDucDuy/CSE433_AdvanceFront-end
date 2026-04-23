import Footer from "../Components/Footer";
import Header from "../Components/Header";
import Navigation from "../Components/Nav";
import ProductBlock from "../Components/ProductBlock";
import Slogan from "../Components/Slogan";

export default function HomePage() {
    return (
        <div className="home blog">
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
            <link rel="stylesheet" id="blankslate-style-css" href="/assests/style.css" type="text/css" media="all" />
            <Header />
            <Navigation />

            <main className="">
                <Slogan />
                <div className="container">
                    <ProductBlock categoryId={1} categoryName="Sản phẩm ưa chuộng" />

                    <div className="loi-cam-on">
                        Vi tính <b>ĐỨC THÀNH</b> xin cảm ơn Quý khách đã tin tưởng và sử dụng sản phẩm của chúng tôi
                    </div>

                    <ProductBlock categoryId={1} categoryName="Laptop" />
                    <ProductBlock categoryId={1} categoryName="MÁY BỘ" />
                    <ProductBlock categoryId={1} categoryName="MÀN HÌNH" />
                </div>

                <div className="news">
                    <div className="container">
                        <a href="http://10.10.128.155/ducthanhcomputer/category/tin-tuc/">
                            <h3 className="news-title">
                                <span>TIN TỨC</span>
                            </h3>
                        </a>
                        <div className="row">
                            <div className="col-12 col-sm-6 col-md-4">
                                <article className="news-item">
                                    <a href="http://10.10.128.155/ducthanhcomputer/intel-ra-mat-cpu-core-i9-10900k-10-nhan-20-luong-max-5-3ghz/">
                                        <div>
                                            <img className="img-fluid" src="./assests/2068314-1024x476.jpg" />
                                        </div>
                                        <div className="news-sub-title">
                                            Intel Ra mắt CPU Core I9-10900K 10 nhân 20 luồng Max 5.3Ghz
                                        </div>
                                    </a>
                                    <div className="news-excerpt">
                                        Intel Core i9-10900K thuộc dòng vi xử lý cho phép mở khoá hệ số nhân, hỗ trợ ép
                                        xung, xung...
                                    </div>
                                    <a
                                        className="btn btn-outline-primary"
                                        href="http://10.10.128.155/ducthanhcomputer/intel-ra-mat-cpu-core-i9-10900k-10-nhan-20-luong-max-5-3ghz/"
                                        role="button"
                                    >
                                        Xem thêm
                                    </a>
                                </article>
                            </div>
                            <div className="col-12 col-sm-6 col-md-4">
                                <article className="news-item">
                                    <a href="http://10.10.128.155/ducthanhcomputer/bo-mach-chu-amd-b550-ra-mat-vao-thang-6/">
                                        <div>
                                            <img
                                                className="img-fluid"
                                                src="./assests/2-CPU-Moi-cua-AMD-se-gia-nhap-dong-Ryzen-3000-1.png"
                                            />
                                        </div>
                                        <div className="news-sub-title">Bo mạch chủ AMD B550 ra mắt vào tháng 6</div>
                                    </a>
                                    <div className="news-excerpt">
                                        Đầu năm nay, có thông tin rằng AMD sẽ bắt đầu sản xuất hàng loạt chipset B550 và
                                        A520 vào...
                                    </div>
                                    <a
                                        className="btn btn-outline-primary"
                                        href="http://10.10.128.155/ducthanhcomputer/bo-mach-chu-amd-b550-ra-mat-vao-thang-6/"
                                        role="button"
                                    >
                                        Xem thêm
                                    </a>
                                </article>
                            </div>
                            <div className="col-12 col-sm-6 col-md-4">
                                <article className="news-item">
                                    <a href="http://10.10.128.155/ducthanhcomputer/card-nvidia-geforce-rtx-3000-series-se-ra-mat-vao-thang-9-2020/">
                                        <div>
                                            <img
                                                className="img-fluid"
                                                src="./assests/nvidia-rtx-3080-ti-1140x570-1-1024x512-1.jpg"
                                            />
                                        </div>
                                        <div className="news-sub-title">
                                            Card NVIDIA GeForce RTX-3000 series Sẽ ra mắt vào tháng 9/2020
                                        </div>
                                    </a>
                                    <div className="news-excerpt">
                                        Như chúng ta đã biết NVIDIA đã giới thiệu cấu trúc Ampere sử dụng trên card đồ
                                        họa mới của...
                                    </div>
                                    <a
                                        className="btn btn-outline-primary"
                                        href="http://10.10.128.155/ducthanhcomputer/card-nvidia-geforce-rtx-3000-series-se-ra-mat-vao-thang-9-2020/"
                                        role="button"
                                    >
                                        Xem thêm
                                    </a>
                                </article>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
