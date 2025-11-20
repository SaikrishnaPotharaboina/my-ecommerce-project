import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import './header.css';

const BACKEND_URL = "https://ecommerce-backend-ufb9.onrender.com";

export function Header({ cart }) {
  const [searchParams] = useSearchParams('');
  const navigate = useNavigate();

  const searchText = searchParams.get('search');
  const [search, setSearch] = useState(searchText || '');

  const updateSearchInput = (event) => {
    setSearch(event.target.value);
  };

  const searchProducts = () => {
    navigate(`/?search=${search}`);
  };

  let totalQuantity = 0;
  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  return (
    <>
      <div className="header">
        <div className="left-section">
          <Link to="/" className="header-link">
            <img
              className="logo"
              src={`${BACKEND_URL}/images/logo-white.png`}
            />
            
            {/* FIXED mobile-logo path */}
            <img
              className="mobile-logo"
              src={`${BACKEND_URL}/images/mobile-logo-white.png`}
            />
          </Link>
        </div>

        <div className="middle-section">
          <input
            className="search-bar"
            type="text"
            placeholder="Search"
            value={search}
            onChange={updateSearchInput}
          />

          <button className="search-button" onClick={searchProducts}>
            <img
              className="search-icon"
              src={`${BACKEND_URL}/images/icons/search-icon.png`}
            />
          </button>
        </div>

        <div className="right-section">
          <Link className="orders-link header-link" to="/orders">
            <span className="orders-text">Orders</span>
          </Link>

          <Link className="cart-link header-link" to="/checkout">
            <img
              className="cart-icon"
              src={`${BACKEND_URL}/images/icons/cart-icon.png`}
            />
            <div className="cart-quantity">{totalQuantity}</div>
            <div className="cart-text">Cart</div>
          </Link>
        </div>
      </div>
    </>
  );
}
