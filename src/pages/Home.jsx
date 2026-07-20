import { useEffect, useState } from "react";
import { getBooks } from "../api/books";
import { getCategories } from "../api/categories";
import BookCard from "../components/BookCard";
import Pagination from "../components/Pagination";
import Spinner from "../components/Spinner";
import { useToast } from "../context/ToastContext";

const PAGE_SIZE = 10;

export default function Home() {
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(null);
  const [page, setPage] = useState(0);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data || res))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { page, size: PAGE_SIZE, sortBy: "id", direction: "desc" };
    if (search) params.search = search;
    if (categoryId) params.categoryId = categoryId;

    getBooks(params)
      .then((res) => setData(res.data))
      .catch(() => showToast("Couldn't load books. Is the backend running?", "error"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, categoryId, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(0);
    setSearch(searchInput.trim());
  };

  const handleCategoryClick = (id) => {
    setPage(0);
    setCategoryId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="page-wrap">
      <div className="container">
        <section className="hero">
          <div className="hero-eyebrow">01 · The Reading Room</div>
          <h1>Find your next favorite book</h1>
          <p className="sub">
            Search the full catalog, browse by category, and check out in a few clicks —
            everything here talks straight to your Spring Boot API.
          </p>
          <div className="hero-actions">
            <a href="#catalog" className="btn btn-brass">Explore Books</a>
          </div>
        </section>

        <form className="search-row" onSubmit={handleSearchSubmit}>
          <div className="search-box">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Search books by title or author…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        {categories.length > 0 && (
          <div className="category-row">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`category-pill${categoryId === c.id ? " active" : ""}`}
                onClick={() => handleCategoryClick(c.id)}
                title={c.description || c.name}
              >
                <span className="spine" />
                {c.name}
              </button>
            ))}
          </div>
        )}

        <div id="catalog" className="section-title-row">
          <h2>{search || categoryId ? "Results" : "Popular Books"}</h2>
          {data && <span className="count">{data.totalElements} book{data.totalElements === 1 ? "" : "s"}</span>}
        </div>

        {loading && <Spinner />}

        {!loading && data && data.content.length === 0 && (
          <div className="empty-state">
            <h3>No books found</h3>
            <p>Try a different search term or clear the category filter.</p>
          </div>
        )}

        {!loading && data && data.content.length > 0 && (
          <>
            <div className="book-grid">
              {data.content.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
            <Pagination page={data.number} totalPages={data.totalPages} onChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
