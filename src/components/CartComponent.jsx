
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { Api } from '../pages/api/Api'; 
// import { Link, useNavigate } from 'react-router-dom';
// import { ImageApi } from '../pages/api/ImageApi';

// const CartComponent = () => {
//   const [cartList, setCartList] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [subtotal, setSubtotal] = useState(0);
//   const navigate = useNavigate();
//   // Hàm để lấy dữ liệu giỏ hàng
//   const fetchCartList = () => {
//     setLoading(true);
//     axios
//       .get(`${Api}/product/cart-list`, {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       })
//       .then((response) => {
//         setCartList(response.data);
//         calculateSubtotal(response.data);
//       })
//       .catch((error) => {
//         console.error('Error fetching cart list:', error);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   };

//   // Hàm tính tổng phụ
//   const calculateSubtotal = (items) => {
//     const total = items.reduce((acc, item) => acc + item.stock.product.price * item.quantity, 0);
//     setSubtotal(total);
//   };

//   // Hàm xử lý thay đổi số lượng sản phẩm
//   const handleQuantityChange = (id, newQuantity) => {
//     const updatedCartList = cartList.map(item => {
//       if (item.id === id) {
//         item.quantity = newQuantity;
//       }
//       return item;
//     });

//     setCartList(updatedCartList);
//     calculateSubtotal(updatedCartList);

//     // Cập nhật số lượng trên server
//     axios
//       .put(`${Api}/product/cart-list/${id}`, { quantity: newQuantity }, {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       })
//       .catch((error) => {
//         console.error('Error updating quantity:', error);
//       });
//   };

//   // Hàm xử lý xóa sản phẩm
//   const handleDelete = (id) => {
//     axios
//       .delete(`${Api}/product/cart-list/${id}`, {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       })
//       .then(() => {
//         const updatedCartList = cartList.filter(item => item.id !== id);
//         setCartList(updatedCartList);
//         calculateSubtotal(updatedCartList);
//       })
//       .catch((error) => {
//         console.error('Error deleting item:', error);
//       });
//   };


//   const handleCheckout = () => {
//     // Navigate to checkout page with cart data
//     navigate('/checkout', { state: { cartList, subtotal } });
//   };

//   // Sử dụng useEffect để lấy dữ liệu giỏ hàng khi component được render
//   useEffect(() => {
//     fetchCartList();
//   }, []);

//   return (
//     <div>
//       {/* Bắt Đầu Khu Vực Hero */}
//       <div className="slider-area">
//         <div className="single-slider slider-height2 d-flex align-items-center">
//           <div className="container">
//             <div className="row">
//               <div className="col-xl-12">
//                 <div className="hero-cap text-center">
//                   <h2>Danh sách giỏ hàng</h2>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       {/*================ Khu Vực Giỏ Hàng =================*/}
//       <section className="cart_area section_padding">
//         <div className="container">
//           <div className="cart_inner">
//             <div className="table-responsive">
//               <table className="table">
//                 <thead>
//                   <tr>
//                     <th scope="col">Sản phẩm</th>
//                     <th scope="col">Giá</th>
//                     <th scope="col">Số lượng</th>
//                     <th scope="col">Tổng cộng</th>
//                     <th scope="col">Hành động</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {loading ? (
//                     <tr>
//                       <td colSpan="5" className="text-center">Đang tải...</td>
//                     </tr>
//                   ) : (
//                     cartList.map(item => (
//                       <tr key={item.id}>
//                         <td>
//                           <div className="media">
//                             <div className="d-flex">
//                               <img src={`${ImageApi}/img/${item.stock.product.photo}`} alt={item.stock.product.photo} />
//                             </div>
//                             <div className="media-body">
//                               <p>{item.stock.product.name}</p>
//                             </div>
//                           </div>
//                         </td>
//                         <td>
//                           <h5>{item.stock.product.price.toFixed(2)} đ</h5>
//                         </td>
//                         <td>
//                           <div className="product_count">
//                             <span className="input-number-decrement" onClick={() => handleQuantityChange(item.id, Math.max(item.quantity - 1, 1))}>
//                               <i className="ti-minus" />
//                             </span>
//                             <input className="input-number" type="text" value={item.quantity} readOnly />
//                             <span className="input-number-increment" onClick={() => handleQuantityChange(item.id, Math.min(item.quantity + 1, item.stock.quantity))}>
//                               <i className="ti-plus" />
//                             </span>
//                           </div>
//                         </td>
//                         <td>
//                           <h5>{(item.stock.product.price * item.quantity).toFixed(2)} đ</h5>
//                         </td>
//                         <td>
//                           <button className="btn_1" onClick={() => handleDelete(item.id)}>Xóa</button>
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                   <tr>
//                     <td />
//                     <td />
//                     <td>
//                       <h5>Tổng phụ</h5>
//                     </td>
//                     <td>
//                       <h5>{subtotal.toFixed(2)} VND</h5>
//                     </td>
//                     <td />
//                   </tr>
//                 </tbody>
//               </table>
//               <div className="checkout_btn_inner float-right">
//                 <Link className="btn_1" to="/shop">Tiếp tục mua sắm</Link>
//                 <button onClick={handleCheckout} className="btn_1 checkout_btn_1">Tiến hành thanh Toán</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       {/*================ Kết Thúc Khu Vực Giỏ Hàng =================*/}
//     </div>
//   );
// };

// export default CartComponent;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Api } from '../pages/api/Api';
import { Link, useNavigate } from 'react-router-dom';
import { ImageApi } from '../pages/api/ImageApi';

const CartComponent = () => {
  const [cartList, setCartList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [subtotal, setSubtotal] = useState(0);
  const navigate = useNavigate();

  // Hàm để lấy dữ liệu giỏ hàng
  const fetchCartList = () => {
    setLoading(true);
    axios
      .get(`${Api}/product/cart-list`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      })
      .then((response) => {
        setCartList(response.data);
        calculateSubtotal(response.data);
      })
      .catch((error) => {
        console.error('Error fetching cart list:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // Hàm tính tổng phụ
  const calculateSubtotal = (items) => {
    const total = items.reduce((acc, item) => acc + item.stock.product.price * item.quantity, 0);
    setSubtotal(total);
  };

  // Hàm xử lý thay đổi số lượng sản phẩm
  const handleQuantityChange = (id, newQuantity) => {
    const updatedCartList = cartList.map((item) => {
      if (item.id === id) {
        item.quantity = newQuantity;
      }
      return item;
    });

    setCartList(updatedCartList);
    calculateSubtotal(updatedCartList);

    // Cập nhật số lượng trên server
    axios
      .put(
        `${Api}/product/cart-list/${id}`,
        { quantity: newQuantity },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      )
      .catch((error) => {
        console.error('Error updating quantity:', error);
      });
  };

  // Hàm xử lý xóa sản phẩm
  const handleDelete = (id) => {
    axios
      .delete(`${Api}/product/cart-list/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      })
      .then(() => {
        const updatedCartList = cartList.filter((item) => item.id !== id);
        setCartList(updatedCartList);
        calculateSubtotal(updatedCartList);
      })
      .catch((error) => {
        console.error('Error deleting item:', error);
      });
  };

  const handleCheckout = () => {
    navigate('/checkout', { state: { cartList, subtotal } });
  };

  useEffect(() => {
    fetchCartList();
  }, []);

  return (
    <div>
      {/* Bắt Đầu Khu Vực Hero */}
      <div className="slider-area">
        <div className="single-slider slider-height2 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="hero-cap text-center">
                  <h2>Danh sách giỏ hàng</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*================ Khu Vực Giỏ Hàng =================*/}
      <section className="cart_area section_padding">
        <div className="container">
          <div className="cart_inner">
            <div className="table-responsive">
              <table className="table table-striped table-bordered table-hover">
                <thead>
                  <tr>
                    <th scope="col">Sản phẩm</th>
                    <th scope="col">Giá</th>
                    <th scope="col">Số lượng</th>
                    <th scope="col">Tổng cộng</th>
                    <th scope="col">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="text-center">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Đang tải...</span>
                        </div>
                      </td>
                    </tr>
                  ) : cartList.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center">
                        Giỏ hàng trống
                      </td>
                    </tr>
                  ) : (
                    cartList.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="media align-items-center">
                            <div className="d-flex">
                              <img
                                src={`${ImageApi}/img/${item.stock.product.photo}`}
                                alt={item.stock.product.name}
                                className="cart-product-img"
                              />
                            </div>
                            <div className="media-body">
                              <p className="mb-0">{item.stock.product.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="align-middle">
                          <h5>{item.stock.product.price.toLocaleString('vi-VN')} đ</h5>
                        </td>
                        <td className="align-middle">
                          <div className="product_count d-flex align-items-center">
                            <button
                              className="btn btn-outline-secondary btn-sm"
                              onClick={() => handleQuantityChange(item.id, Math.max(item.quantity - 1, 1))}
                            >
                              <i className="ti-minus" />
                            </button>
                            <input
                              className="form-control text-center mx-2"
                              type="text"
                              value={item.quantity}
                              readOnly
                              style={{ width: '60px' }}
                            />
                            <button
                              className="btn btn-outline-secondary btn-sm"
                              onClick={() =>
                                handleQuantityChange(item.id, Math.min(item.quantity + 1, item.stock.quantity))
                              }
                            >
                              <i className="ti-plus" />
                            </button>
                          </div>
                        </td>
                        <td className="align-middle">
                          <h5>{(item.stock.product.price * item.quantity).toLocaleString('vi-VN')} đ</h5>
                        </td>
                        <td className="align-middle">
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                  {cartList.length > 0 && (
                    <tr>
                      <td colSpan="2" />
                      <td className="align-middle">
                        <h5 className="fw-bold">Tổng phụ</h5>
                      </td>
                      <td className="align-middle">
                        <h5 className="fw-bold">{subtotal.toLocaleString('vi-VN')} đ</h5>
                      </td>
                      <td />
                    </tr>
                  )}
                </tbody>
              </table>
              <div className="checkout_btn_inner d-flex justify-content-end mt-4">
                <Link className="btn btn-outline-primary me-2" to="/shop">
                  Tiếp tục mua sắm
                </Link>
                <button
                  onClick={handleCheckout}
                  className="btn btn-primary checkout_btn_1"
                  disabled={cartList.length === 0}
                >
                  Tiến hành thanh toán
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*================ Kết Thúc Khu Vực Giỏ Hàng =================*/}
    </div>
  );
};

export default CartComponent;