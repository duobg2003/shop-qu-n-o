import React from 'react';
import axios from 'axios';
import { Api } from './../api/Api'; // Đảm bảo đường dẫn đúng
import { useLocation, useNavigate } from 'react-router-dom';
import { PayPalButton } from "react-paypal-button-v2";
import { Link } from 'react-router-dom';


const ProductCheckout = () => {
    const location = useLocation();
    const { cartList, subtotal } = location.state || { cartList: [], subtotal: 0 };
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const navigate = useNavigate(); // Hook for navigation

    // Hàm xử lý lưu đơn hàng
    const handlePayment = () => {
        const total = subtotal + 10; // Include shipping cost
        const orderItems = cartList.map(item => ({
            product_id: item.stock.product.id,
            quantity: item.quantity,
            price: item.stock.product.price * item.quantity
        }));

        if (total <= 0) {
            alert("Total amount must be greater than 0.");
            return;
        }

        // Post order to the backend
        axios.post(`${Api}/order`, {
            user_id: userId, // Replace with the actual user ID if dynamic
            amount: total,
            order_items: orderItems
        }, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(response => {
                console.log('Order saved:', response.data);
                alert("Payment and order saved successfully!");
                navigate('/');

                // Clear cart
                axios.delete(`${Api}/cart/clear`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                    .then(() => {
                        console.log('Cart cleared');
                        localStorage.removeItem('checkoutList');
                        localStorage.removeItem('cartList');
                    })
                    .catch(error => {
                        console.error('Error clearing cart:', error.response?.data);
                    });

            })

            .catch(error => {
                console.error('Error saving order:', error.response?.data);
                alert(`Error: ${error.response?.data.message || 'Failed to save order. Please try again.'}`);
            });
    };



    return (
        <div>
            {/* Hero Area Start */}
            <div className="slider-area">
                <div className="single-slider slider-height2 d-flex align-items-center">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-12">
                                <div className="hero-cap text-center">
                                    <h2>Thanh Toán</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/*================Checkout Area =================*/}
            <section className="checkout_area section_padding">
                <div className="container">
                    {!token ? (
                        <div className="returning_customer">
                            <div className="check_title">
                                <h2>
                                    Khách hàng đã có tài khoản?
                                    <a href="#">Nhấn vào đây để đăng nhập</a>
                                </h2>
                            </div>
                            <p>
                                Nếu bạn đã từng mua sắm với chúng tôi, vui lòng nhập thông tin của bạn vào các ô bên dưới.
                            </p>
                            <form className="row contact_form" action="#" method="post" noValidate="novalidate">
                                <div className="col-md-6 form-group p_star">
                                    <input type="text" className="form-control" id="name" name="name" defaultValue=" " />
                                    <span className="placeholder" data-placeholder="Tên đăng nhập hoặc Email" />
                                </div>
                                <div className="col-md-6 form-group p_star">
                                    <input type="password" className="form-control" id="password" name="password" defaultValue />
                                    <span className="placeholder" data-placeholder="Mật khẩu" />
                                </div>
                                <div className="col-md-12 form-group">
                                    <button type="submit" value="submit" className="btn_3">
                                        Đăng nhập
                                    </button>
                                    <div className="creat_account">
                                        <input type="checkbox" id="f-option" name="selector" />
                                        <label htmlFor="f-option">Nhớ tôi</label>
                                    </div>
                                    <a className="lost_pass" href="#">Quên mật khẩu?</a>
                                </div>
                            </form>
                        </div>
                    ) : null}

                    <div className="billing_details">
                        <div className="row">
                            <div className="col-lg-8">
                                <h3>Thông tin thanh toán</h3>
                                <form className="row contact_form" action="#" method="post" noValidate="novalidate">
                                    <div className="col-md-6 form-group p_star">
                                        <input type="text" className="form-control" id="first" name="name" />
                                        <span className="placeholder" data-placeholder="Tên" />
                                    </div>
                                    <div className="col-md-6 form-group p_star">
                                        <input type="text" className="form-control" id="last" name="name" />
                                        <span className="placeholder" data-placeholder="Họ" />
                                    </div>
                                    <div className="col-md-6 form-group p_star">
                                        <input type="text" className="form-control" id="number" name="number" />
                                        <span className="placeholder" data-placeholder="Số điện thoại" />
                                    </div>
                                    <div className="col-md-6 form-group p_star">
                                        <input type="text" className="form-control" id="email" name="email" />
                                        <span className="placeholder" data-placeholder="Địa chỉ Email" />
                                    </div>

                                    <div className="col-md-12 form-group p_star">
                                        <select className="country_select">
                                            <option value={1}>Quận/Huyện</option>
                                            <option value={2}>Quận/Huyện</option>
                                            <option value={4}>Quận/Huyện</option>
                                        </select>
                                    </div>
                                    <div className="col-md-12 form-group p_star">
                                        <input type="text" className="form-control" id="add1" name="add1" />
                                        <span className="placeholder" data-placeholder="Địa chỉ" />
                                    </div>

                                    <div className="col-md-12 form-group">
                                        <div className="creat_account">
                                            <h3>Thông tin giao hàng</h3>
                                            <input type="checkbox" id="f-option3" name="selector" />
                                            <label htmlFor="f-option3">Gửi đến địa chỉ khác?</label>
                                        </div>
                                        <textarea className="form-control" name="message" id="message" rows={1} placeholder="Ghi chú đơn hàng" defaultValue={""} />
                                    </div>
                                </form>
                            </div>
                            <div className="col-lg-4">
                                <div className="order_box">
                                    <h2>Đơn hàng của bạn</h2>
                                    <ul className="list">
                                        <li>
                                            <a href="#">Sản phẩm
                                                <span>Tổng</span>
                                            </a>
                                        </li>
                                        {cartList.map(item => (
                                            <li key={item.id}>
                                                <a href="#">{item.stock.product.name}
                                                    <span className="middle">x {item.quantity}</span>
                                                    <span className="last">{(item.stock.product.price * item.quantity).toFixed(2)} VND</span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                    <ul className="list list_2">
                                        <li>
                                            <a href="#">Tổng phụ
                                                <span>{subtotal.toFixed(2)} VND</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#">Phí vận chuyển
                                                <span>Giá cố định: 100.000 VND</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#">Tổng
                                                <span>{(subtotal + 100000).toFixed(2)} VND</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>



                                {/* PayPal button */}
                                <PayPalButton
                                    amount={(subtotal + 100000).toFixed(2)}
                                    onSuccess={(details, data) => {
                                        alert("Giao dịch thành công bởi " + details.payer.name.given_name);

                                        // Gọi hàm handlePayment để lưu đơn hàng vào database
                                        handlePayment();

                                        // OPTIONAL: Gửi yêu cầu tới server để lưu giao dịch
                                        return fetch("/paypal-transaction-complete", {
                                            method: "post",
                                            body: JSON.stringify({
                                                orderID: data.orderID
                                            })
                                        });
                                    }}
                                />

                                <button
                                    className="btn_3"
                                    onClick={handlePayment}
                                    style={{ width: '100%', marginTop: '20px' }}
                                >
                                    Đặt hàng (Thanh toán khi nhận hàng)
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*================End Checkout Area =================*/}
        </div>
    );
};

export default ProductCheckout;
