import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </span>
          Folio
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Home
          </NavLink>
          <NavLink to="/orders" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            My Orders
          </NavLink>
          {isAdmin && (
            <>
              <NavLink to="/admin/books" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                Manage Books
              </NavLink>
              <NavLink to="/admin/categories" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                Manage Categories
              </NavLink>
              <NavLink to="/admin/orders" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                All Orders
              </NavLink>
            </>
          )}
        </nav>

        <div className="nav-right">
          <NavLink to="/cart" className="nav-icon-btn" aria-label="Cart">
            Cart
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </NavLink>

          {isAuthenticated ? (
            <div className="nav-user">
              <span className="nav-user-email">{user.email}</span>
              {isAdmin && <span className="nav-role-pill">Admin</span>}
              <button className="nav-logout" onClick={handleLogout}>Log out</button>
            </div>
          ) : (
            <>
              <NavLink to="/login" className="nav-icon-btn">Log in</NavLink>
              <NavLink to="/register" className="btn btn-brass btn-sm">Sign up</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
