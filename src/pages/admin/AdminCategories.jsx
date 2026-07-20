import { useEffect, useState } from "react";
import { createCategory, deleteCategory, getCategories, updateCategory } from "../../api/categories";
import Spinner from "../../components/Spinner";
import { useToast } from "../../context/ToastContext";

const emptyForm = { name: "", description: "" };

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(undefined);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const load = () => {
    setLoading(true);
    return getCategories()
      .then((res) => setCategories(res.data || res))
      .catch(() => showToast("Couldn't load categories", "error"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const openNew = () => { setEditing(null); setForm(emptyForm); setErrors({}); };
  const openEdit = (cat) => { setEditing(cat); setForm({ name: cat.name, description: cat.description || "" }); setErrors({}); };
  const closeModal = () => setEditing(undefined);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setErrors({ name: "Name is required" });
      return;
    }
    setSubmitting(true);
    try {
      if (editing) {
        await updateCategory(editing.id, form);
        showToast("Category updated");
      } else {
        await createCategory(form);
        showToast("Category added");
      }
      closeModal();
      load();
    } catch (err) {
      const data = err.response?.data;
      if (data?.data && typeof data.data === "object") setErrors(data.data);
      else showToast(data?.message || "Couldn't save category", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (cat) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    try {
      await deleteCategory(cat.id);
      showToast("Category deleted");
      load();
    } catch (err) {
      showToast(err.response?.data?.message || "Couldn't delete category", "error");
    }
  };

  return (
    <div className="page-wrap">
      <div className="container">
        <div className="admin-header">
          <h1 style={{ fontSize: 26 }}>Manage Categories</h1>
          <button className="btn btn-primary" onClick={openNew}>+ Add Category</button>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <table className="admin-table">
            <thead>
              <tr><th>Name</th><th>Description</th><th></th></tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td style={{ fontWeight: 600 }}>{cat.name}</td>
                  <td>{cat.description || "—"}</td>
                  <td>
                    <div className="admin-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(cat)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cat)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {categories.length === 0 && !loading && (
          <div className="empty-state">
            <h3>No categories yet</h3>
            <p>Add a category so books can be organized by genre.</p>
          </div>
        )}

        {editing !== undefined && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 style={{ fontSize: 19 }}>{editing ? "Edit Category" : "Add Category"}</h3>
                <button className="modal-close" onClick={closeModal} aria-label="Close">×</button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label>Name</label>
                  <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                  {errors.name && <div className="field-error">{errors.name}</div>}
                </div>
                <div className="field">
                  <label>Description</label>
                  <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button type="button" className="btn btn-outline" onClick={closeModal}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? "Saving…" : editing ? "Save Changes" : "Add Category"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
