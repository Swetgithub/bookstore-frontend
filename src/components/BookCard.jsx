import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <div className="book-cover">
        {book.imageUrl ? (
          <img src={book.imageUrl} alt={book.title} loading="lazy" />
        ) : (
          <div className="placeholder">{book.title}</div>
        )}
      </div>
      <div className="book-card-body">
        <div className="book-card-title">{book.title}</div>
        <div className="book-card-author">{book.author}</div>
        <div className="book-card-footer">
          <span className="price">{Number(book.price).toFixed(2)}</span>
        </div>
      </div>
    </Link>
  );
}
