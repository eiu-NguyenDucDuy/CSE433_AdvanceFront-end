export default function Breadcrumb() {
  return (
    <>
      <nav aria-label="breadcrumb">
        <div className="container">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="http://10.10.128.155/ducthanhcomputer">Trang chủ</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Laptop cũ
            </li>
          </ol>
        </div>
      </nav>
    </>
  );
}
