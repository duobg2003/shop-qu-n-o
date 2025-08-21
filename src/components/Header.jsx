import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthenticationComponent from './AuthenticationComponent';
import './header.css';
import Authentication from '../pages/auth/Authentication';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen) setSearchTerm(''); // Clear search term when closing
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/${encodeURIComponent(searchTerm)}`);
      toggleSearch();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      toggleSearch();
    }
  }; return (
    <div className="header-area">
      <div className="main-header header-sticky">
        <div className="container-fluid">
          <div className="menu-wrapper">
            {/* Logo */}
            <div className="logo">
              <Link to="/"><img src="assets/img/logo/logo.png" alt="Logo" /></Link>
            </div>
            {/* Main-menu */}
            <div className="main-menu d-none d-lg-block">
              <nav>
                <ul id="navigation">
                  <li><Link to="/">Trang chủ</Link></li>
                  <li><Link to="shop">Cửa hàng</Link></li>
                  <li><Link to="about">Giới thiệu</Link></li>
                  {/* <li><Link to="shop">Danh sách sản phẩm</Link></li> */}


                  <li><Link to="blog">Blog</Link>
                    {/* <ul className="submenu">
                      <li><Link to="blog">Blog</Link></li>
                      <li><Link to="blog-details">Chi tiết blog</Link></li>
                    </ul> */}
                  </li>
                  {/* <li><a href="#">Trang</a>
                    <ul className="submenu">
                      <li><Link to="login">Đăng nhập</Link></li>
                      <li><Link to="cart">Giỏ hàng</Link></li>
                      <li><a href="elements.html">Thành phần</a></li>
                      <li><a href="confirmation.html">Xác nhận</a></li>
                      <li><Link to="checkout">Thanh toán</Link></li>
                      <li><Link to="MyOrder">Đơn hàng của tôi</Link></li>
                      <li><Link to="history">Lịch sử thanh toán</Link></li>
                     
                    </ul>
                  </li> */}
                  <li><Link to="contact">Liên hệ</Link></li>
                </ul>
              </nav>
            </div>
            {/* Header Right */}
            <div className="header-right">
              <ul>
                <li>
                  <div
                    className="nav-search search-switch"
                    onClick={toggleSearch}
                    role="button"
                    aria-label="Toggle search"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && toggleSearch()}
                  >
                    <span className="flaticon-search" />
                  </div>
                </li>
                <li>
                  <Authentication />
                </li>
                <li><Link to="cart"><span className="flaticon-shopping-cart" /></Link></li>
              </ul>
            </div>
          </div>
          {/* Mobile Menu */}
          <div className="col-12">
            <div className="mobile_menu d-block d-lg-none" />
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="search-overlay" onKeyDown={handleKeyDown}>
          <form onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
              aria-label="Search products"
            />
            <button type="submit" style={{ display: 'none' }} />
            <button
              onClick={toggleSearch}
              className="close-search"
              aria-label="Close search"
            >
              X
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Header;
