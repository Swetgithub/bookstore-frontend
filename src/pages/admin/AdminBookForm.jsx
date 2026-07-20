import { useEffect, useState } from "react";

const emptyForm = { title: "", author: "", price: "", stock: "", imageUrl: "", categoryId: "" };

export default function AdminBookForm({ book, categories, onCancel, onSubmit, submitting }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || "",
        author: book.author || "",
        price: book.price ?? "",
        stock: book.stock ?? "",
        imageUrl: book.imageUrl || "",
        categoryId: book.categoryId ?? "",
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [book]);

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.author.trim()) errs.author = "Author is required";
    if (!(Number(form.price) > 0)) errs.price = "Price must be greater than 0";
    if (!(Number(form.stock) >= 0)) errs.stock = "Stock must be 0 or more";
    if (!form.categoryId) errs.categoryId = "Category is required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    try {
      await onSubmit({
        title: form.title.trim(),
        author: form.author.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        imageUrl: form.imageUrl.trim(),
        categoryId: Number(form.categoryId),
      });
    } catch (err) {
      const data = err.response?.data;
      if (data?.data && typeof data.data === "object") {
        setErrors(data.data);
      }
    }
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ fontSize: 19 }}>{book ? "Edit Book" : "Add Book"}</h3>
          <button className="modal-close" onClick={onCancel} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Title</label>
            <input value={form.title} onChange={handleChange("title")} />
            {errors.title && <div className="field-error">{errors.title}</div>}
          </div>
          <div className="field">
            <label>Author</label>
            <input value={form.author} onChange={handleChange("author")} />
            {errors.author && <div className="field-error">{errors.author}</div>}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div className="field">
              <label>Price (₹)</label>
              <input type="number" min="0.01" step="0.01" value={form.price} onChange={handleChange("price")} />
              {errors.price && <div className="field-error">{errors.price}</div>}
            </div>
            <div className="field">
              <label>Stock</label>
              <input type="number" min="0" step="1" value={form.stock} onChange={handleChange("stock")} />
              {errors.stock && <div className="field-error">{errors.stock}</div>}
            </div>
          </div>
          <div className="field">
            <label>Category</label>
            <select value={form.categoryId} onChange={handleChange("categoryId")}>
              <option value="">Select a category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {errors.categoryId && <div className="field-error">{errors.categoryId}</div>}
          </div>
          <div className="field">
            <label>Image URL</label>
            <input value={form.imageUrl} onChange={handleChange("imageUrl")} placeholder="https://…" />
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Saving…" : book ? "Save Changes" : "Add Book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
