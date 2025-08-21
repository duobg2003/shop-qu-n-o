import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import About from "./pages/About";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Latest from "./pages/Latest";
import Pages from "./pages/Pages";
import ProductDetail from './pages/products/ProductDetails';
import BlogDetails from "./pages/BlogDetails";
import Login from "./pages/auth/Login";
import Cart from './pages/cart/Cart';
import Header from "./components/Header";
import Footer from "./components/Footer";
import Register from "./pages/auth/Register";
import ProductItem from "./pages/products/ProductItem";
import Shop from "./pages/products/Shop";
import Admin from './admin/Admin';
import List from "./admin/components/Product/list.component";
import CreateProduct from "./admin/components/Product/create.component";
import EditProduct from "./admin/components/Product/edit.component";
import CategoryList from "./admin/components/Category/CategoryList";
import ProductCheckout from "./pages/products/ProductCheckout";
import PaymentHistory from "./components/PaymentHistory";
import OrderList from './admin/components/Order/OrderList';
import UserList from "./admin/components/User/UserList";
import OrderHistory from "./pages/orders/OrderHistory";
import MyAccount from "./pages/acount/MyAccount";
import Checkout from "./pages/orders/Checkout";
import DashboardList from "./admin/components/Dashboard/Dashboard";
import SearchResultPage from "./components/SearchResultPage";

function App() {
  // Sử dụng hook useLocation để lấy đường dẫn hiện tại
  const location = useLocation();

  // Kiểm tra nếu đang ở trang admin (bất kỳ route nào bắt đầu với "/dashboard")
  const isAdminRoute = location.pathname.startsWith("/dashboard");

  return (
    <div className="App">
      {/* Chỉ hiện Header và Footer nếu không phải là trang Admin */}
      {!isAdminRoute && <Header />}

      <Routes>
        {/* Các route chính */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/latest" element={<Latest />} />
        <Route path="/search/:searchTerm" element={<SearchResultPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/pages" element={<Pages />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/blog-details" element={<BlogDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/MyOrder" element={<OrderHistory />} />
        <Route path="/register" element={<Register />} />
        <Route path="/product_item" element={<ProductItem />} />
        <Route path="/history" element={<PaymentHistory />} />
        <Route path="/my-account" element={<MyAccount />} />
        {/* Các route con cho trang Dashboard */}
     <Route path="/dashboard" element={<Admin />}>
  <Route index element={<DashboardList />} /> {/* Route mặc định */}

  {/* Route cha: product */}
  <Route path="product">
    <Route index element={<List />} /> {/* Danh sách sản phẩm */}
    <Route path="create" element={<CreateProduct />} /> {/* Tạo sản phẩm */}
    <Route path="edit/:id" element={<EditProduct />} /> {/* Chỉnh sửa sản phẩm */}
  </Route>

  <Route path="category" element={<CategoryList />} /> 
  <Route path="orders" element={<OrderList />} /> 
  <Route path="users" element={<UserList />} /> 
</Route>


      </Routes>

      {/* Chỉ hiện Footer nếu không phải là trang Admin */}
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default App;
