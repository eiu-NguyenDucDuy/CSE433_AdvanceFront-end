import Footer from "../Components/Footer";
import Header from "../Components/Header";
import Navigation from "../Components/Nav";

export default function AddProductCategoryPage() {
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

      <main className="container mt-4 mb-5">
        <h3 className="mb-4">Add New Product Category</h3>

        <form>
          <div className="form-group">
            <label>Category Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter category name"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="Enter description"
            />
          </div>

          <div className="mt-4">
            <button type="button" className="btn btn-success mr-2">
              Save
            </button>

            <a href="#" className="btn btn-secondary">
              Cancel
            </a>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
