import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Api } from '../api/Api';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PayPalButton } from 'react-paypal-button-v2';
import Swal from 'sweetalert2';

const Checkout = () => {
    const location = useLocation();
    const { cartList, subtotal } = location.state || { cartList: [], subtotal: 0 };
    const token = localStorage.getItem('token');
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');

    // State for addresses and form
    const [user, setUser] = useState(null);
    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [showAddAddressForm, setShowAddAddressForm] = useState(false);
    const [addressForm, setAddressForm] = useState({
        userId: userId,
        firstname: '',
        lastname: '',
        address: '',
        city: '',
        country: '',
        zip: '',
        telephone: '',
    });
    const [shipToDifferentAddress, setShipToDifferentAddress] = useState(false);
    const [orderNotes, setOrderNotes] = useState('');

    // Fetch user addresses
    const fetchUserAddresses = async () => {
        try {
            const response = await axios.get(`${Api}/user/default-address/${userId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setUser(response.data.user);
            // Set default address if available
            if (response.data.user.address_id) {
                setSelectedAddressId(response.data.user.address_id);
                const defaultAddress = response.data.user.addresses.find(
                    (addr) => addr.id === response.data.user.address_id
                );
                if (defaultAddress) {
                    setAddressForm({
                        firstname: defaultAddress.firstname,
                        lastname: defaultAddress.lastname,
                        address: defaultAddress.address,
                        city: defaultAddress.city,
                        country: defaultAddress.country,
                        zip: defaultAddress.zip,
                        telephone: defaultAddress.telephone,
                    });
                }
            }
        } catch (error) {
            console.error('Error fetching addresses:', error);
            Swal.fire({
                icon: 'error',
                text: 'Không thể tải thông tin địa chỉ',
            });
        }
    };

    // Handle address form input changes
    const handleAddressInputChange = (e) => {
        const { name, value } = e.target;
        setAddressForm({ ...addressForm, [name]: value });
    };

    // Add new address
    const addAddress = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                `${Api}/user/address`,
                { ...addressForm },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            Swal.fire({
                icon: 'success',
                text: 'Thêm địa chỉ thành công!',
            });
            setShowAddAddressForm(false);
            await fetchUserAddresses(); // Refresh addresses
            setSelectedAddressId(response.data.address?.id); // Assuming backend returns the new address
        } catch (error) {
            console.error('Error adding address:', error);
            Swal.fire({
                icon: 'error',
                text: error.response?.data?.message || 'Không thể thêm địa chỉ',
            });
        }
    };

    // Handle payment and order creation
    const handlePayment = async () => {
        const total = subtotal + 10; // Include shipping cost
        const orderItems = cartList.map((item) => ({
            product_id: item.stock.product.id,
            quantity: item.quantity,
            price: item.stock.product.price * item.quantity,
        }));

        if (total <= 0) {
            Swal.fire({
                icon: 'error',
                text: 'Tổng số tiền phải lớn hơn 0.',
            });
            return;
        }

        if (!selectedAddressId && !shipToDifferentAddress) {
            Swal.fire({
                icon: 'error',
                text: 'Vui lòng chọn hoặc thêm địa chỉ giao hàng.',
            });
            return;
        }

        try {
            let addressId = selectedAddressId;
            if (shipToDifferentAddress) {
                // Create new address if shipping to different address
                const addressResponse = await axios.post(
                    `${Api}/user/address`,
                    { ...addressForm },
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                addressId = addressResponse.data.address?.id;
            }

            // Post order to the backend
            const response = await axios.post(
                `${Api}/order`,
                {
                    user_id: userId,
                    amount: total,
                    // address_id: addressId,
                    order_items: orderItems,
                    notes: orderNotes,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            Swal.fire({
                icon: 'success',
                text: 'Đặt hàng thành công!',
            });

            // Clear cart
            await axios.delete(`${Api}/cart/clear`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            localStorage.removeItem('checkoutList');
            localStorage.removeItem('cartList');

            navigate('/');
        } catch (error) {
            console.error('Error saving order:', error);
            Swal.fire({
                icon: 'error',
                text: error.response?.data?.message || 'Không thể đặt hàng. Vui lòng thử lại.',
            });
        }
    };

    useEffect(() => {
        if (token) {
            fetchUserAddresses();
        }
    }, [token]);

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
                                    Khách hàng đã có tài khoản?{' '}
                                    <Link to="/login">Nhấn vào đây để đăng nhập</Link>
                                </h2>
                            </div>
                            <p>
                                Nếu bạn đã từng mua sắm với chúng tôi, vui lòng nhập thông tin của
                                bạn vào các ô bên dưới.
                            </p>
                            {/* Login form (can be replaced with a redirect to login page) */}
                        </div>
                    ) : (
                        <div className="billing_details">
                            <div className="row">
                                <div className="col-lg-8">
                                    <h3>Thông tin thanh toán</h3>
                                    <form className="row contact_form" onSubmit={(e) => e.preventDefault()}>
                                        {user?.addresses?.length > 0 && !showAddAddressForm ? (
                                            <div className="col-md-12 form-group p_star">
                                                <label>Chọn địa chỉ giao hàng</label>
                                                <select
                                                    className="form-control"
                                                    value={selectedAddressId || ''}
                                                    onChange={(e) => setSelectedAddressId(Number(e.target.value))}
                                                >
                                                    <option value="">-- Chọn địa chỉ --</option>
                                                    {user.addresses.map((address) => (
                                                        <option key={address.id} value={address.id}>
                                                            {`${address.firstname} ${address.lastname}, ${address.address}, ${address.city}, ${address.country}`}
                                                        </option>
                                                    ))}
                                                </select>
                                                <button
                                                    type="button"
                                                    className="btn_3 mt-3"
                                                    onClick={() => setShowAddAddressForm(true)}
                                                >
                                                    Thêm địa chỉ mới
                                                </button>
                                            </div>
                                        ) : (
                                            <div>
                                                <h4>{showAddAddressForm ? 'Thêm địa chỉ mới' : 'Nhập địa chỉ giao hàng'}</h4>
                                                <div className="col-md-6 form-group p_star">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="firstname"
                                                        value={addressForm.firstname}
                                                        onChange={handleAddressInputChange}
                                                        placeholder="Tên"
                                                        required
                                                    />
                                                </div>
                                                <div className="col-md-6 form-group p_star">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="lastname"
                                                        value={addressForm.lastname}
                                                        onChange={handleAddressInputChange}
                                                        placeholder="Họ"
                                                        required
                                                    />
                                                </div>
                                                <div className="col-md-6 form-group p_star">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="telephone"
                                                        value={addressForm.telephone}
                                                        onChange={handleAddressInputChange}
                                                        placeholder="Số điện thoại"
                                                        required
                                                    />
                                                </div>
                                                <div className="col-md-6 form-group p_star">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="email"
                                                        placeholder="Địa chỉ Email"
                                                    />
                                                </div>
                                                <div className="col-md-12 form-group p_star">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="address"
                                                        value={addressForm.address}
                                                        onChange={handleAddressInputChange}
                                                        placeholder="Địa chỉ"
                                                        required
                                                    />
                                                </div>
                                                <div className="col-md-12 form-group p_star">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="city"
                                                        value={addressForm.city}
                                                        onChange={handleAddressInputChange}
                                                        placeholder="Thành phố"
                                                        required
                                                    />
                                                </div>
                                                <div className="col-md-12 form-group p_star">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="country"
                                                        value={addressForm.country}
                                                        onChange={handleAddressInputChange}
                                                        placeholder="Quốc gia"
                                                        required
                                                    />
                                                </div>
                                                <div className="col-md-12 form-group p_star">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="zip"
                                                        value={addressForm.zip}
                                                        onChange={handleAddressInputChange}
                                                        placeholder="Mã bưu điện"
                                                        required
                                                    />
                                                </div>
                                                {showAddAddressForm && (
                                                    <button type="button" className="btn_3" onClick={addAddress}>
                                                        Lưu địa chỉ
                                                    </button>
                                                )}
                                                {user?.addresses?.length > 0 && showAddAddressForm && (
                                                    <button
                                                        type="button"
                                                        className="btn_3 mt-3"
                                                        onClick={() => setShowAddAddressForm(false)}
                                                    >
                                                        Chọn địa chỉ hiện có
                                                    </button>
                                                )}
                                            </div>
                                        )}

                                        <div className="col-md-12 form-group">
                                            <div className="creat_account">
                                                <h3>Thông tin giao hàng</h3>
                                                <input
                                                    type="checkbox"
                                                    id="f-option3"
                                                    name="selector"
                                                    checked={shipToDifferentAddress}
                                                    onChange={() => setShipToDifferentAddress(!shipToDifferentAddress)}
                                                />
                                                <label htmlFor="f-option3">Gửi đến địa chỉ khác?</label>
                                            </div>
                                            <textarea
                                                className="form-control"
                                                name="message"
                                                rows={1}
                                                placeholder="Ghi chú đơn hàng"
                                                value={orderNotes}
                                                onChange={(e) => setOrderNotes(e.target.value)}
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="col-lg-4">
                                    <div className="order_box">
                                        <h2>Đơn hàng của bạn</h2>
                                        <ul className="list">
                                            <li>
                                                <a href="#">
                                                    Sản phẩm
                                                    <span>Tổng</span>
                                                </a>
                                            </li>
                                            {cartList.map((item) => (
                                                <li key={item.id}>
                                                    <a href="#">
                                                        {item.stock.product.name}
                                                        <span className="middle">x {item.quantity}</span>
                                                        <span className="last">
                                                            {(item.stock.product.price * item.quantity).toFixed(2)} VND
                                                        </span>
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                        <ul className="list list_2">
                                            <li>
                                                <a href="#">
                                                    Tổng phụ
                                                    <span>{subtotal.toFixed(2)} VND</span>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="#">
                                                    Phí vận chuyển
                                                    <span>Giá cố định: 100.000 VND</span>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="#">
                                                    Tổng
                                                    <span>{(subtotal + 100000).toFixed(2)} VND</span>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* PayPal Button */}
{/* <PayPalButton
    amount={(subtotal + 100000).toFixed(2)}
    onSuccess={async (details, data) => {
        Swal.fire({
            icon: 'success',
            text: `Giao dịch thành công bởi ${details.payer.name.given_name}`,
        });
        await handlePayment();
    }}
    onError={(error) => {
        Swal.fire({
            icon: 'error',
            text: 'Thanh toán PayPal thất bại. Vui lòng thử lại.',
        });
    }}  
/> */}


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
                    )}
                </div>
            </section>
            {/*================End Checkout Area =================*/}
        </div>
    );
};

export default Checkout;