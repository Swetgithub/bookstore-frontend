import { useEffect, useState } from "react";
import { createBook, deleteBook, getBooks, updateBook } from "../../api/books";
import { getCategories } from "../../api/categories";
import Pagination from "../../components/Pagination";
import Spinner from "../../components/Spinner";
import { useToast } from "../../context/ToastContext";
import AdminBookForm from "./AdminBookForm";

const PAGE_SIZE = 10;

export default function AdminBooks() {
  const [data, setData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [editingBook, setEditingBook] = useState(undefined); // undefined = closed, null = new, object = edit
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const loadBooks = () => {
    setLoading(true);
    return getBooks({ page, size: PAGE_SIZE, sortBy: "id", direction: "desc" })
      .then((res) => setData(res.data))
      .catch(() => showToast("Couldn't load books", "error"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data || res)).catch(() => {});
  }, []);

  useEffect(() => {
    loadBooks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (editingBook) {
        await updateBook(editingBook.id, payload);
        showToast("Book updated");
      } else {
        await createBook(payload);
        showToast("Book added");
      }
      setEditingBook(undefined);
      loadBooks();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (book) => {
    if (!window.confirm(`Delete "${book.title}"? This can't be undone.`)) return;
    try {
      await deleteBook(book.id);
      showToast("Book deleted");
      loadBooks();
    } catch (err) {
      showToast(err.response?.data?.message || "Couldn't delete book", "error");
    }
  };

  return (
    <div className="page-wrap">
      <div className="container">
        <div className="admin-header">
          <h1 style={{ fontSize: 26 }}>Manage Books</h1>
          <button className="btn btn-primary" onClick={() => setEditingBook(null)}>+ Add Book</button>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data?.content?.map((book) => (
                  <tr key={book.id}>
                    <td style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.categoryName || "—"}</td>
                    <td className="price">{Number(book.price).toFixed(2)}</td>
                    <td>{book.stock}</td>
                    <td>
                      <div className="admin-actions">
                        <button className="btn btn-outline btn-sm" onClick={() => setEditingBook(book)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(book)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {data && data.content.length === 0 && (
              <div className="empty-state">
                <h3>No books yet</h3>
                <p>Add your first book to the catalog.</p>
              </div>
            )}

            {data && <Pagination page={data.number} totalPages={data.totalPages} onChange={setPage} />}
          </>
        )}

        {editingBook !== undefined && (
          <AdminBookForm
            book={editingBook}
            categories={categories}
            submitting={submitting}
            onCancel={() => setEditingBook(undefined)}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
}
