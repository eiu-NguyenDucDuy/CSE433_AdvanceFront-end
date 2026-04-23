import "./style.css";

export default function AddProductCategoryPage() {
  return (
    <>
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
    </>
  );
}
