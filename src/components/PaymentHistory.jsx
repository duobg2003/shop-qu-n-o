import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Api } from '../pages/api/Api';

function PaymentHistory() {
    const [orders, setOrders] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const userId = localStorage.getItem("userId");
    useEffect(() => {
        // Gọi API để lấy dữ liệu lịch sử mua hàng
        axios.get(`${Api}/payment-history/${userId}`)
            .then(response => {
                setOrders(response.data);
                setSuccessMessage('Lịch sử thanh toán đã được lưu.');

                // Tự động ẩn thông báo sau 3 giây
                setTimeout(() => {
                    setSuccessMessage('');
                }, 3000);
            })
            .catch(error => {
                console.error('Có lỗi khi lấy dữ liệu!', error);
                setErrorMessage('Không thể lấy lịch sử thanh toán, vui lòng thử lại sau.');

                // Tự động ẩn thông báo lỗi sau 3 giây
                setTimeout(() => {
                    setErrorMessage('');
                }, 3000);
            });
    }, []);

    // Phương thức để render danh sách lịch sử thanh toán
    const renderPaymentHistory = () => {
        return orders.map((order, index) => (
            <tr key={order.id}>
                <td>{index + 1}</td> {/* Thêm số thứ tự */}
                <td>{order.amount} đ</td>
                <td>Thẻ tín dụng </td>
                <td>{order.status || 'Hoàn tất'}</td> {/* Bạn có thể thay đổi theo logic của trạng thái */}
                {/* <td>{new Date(order.created_at).toLocaleString()}</td> */}
            </tr>
        ));
    };

    return (
        <div className="container">
            <h2>Lịch Sử Thanh Toán</h2>

            {successMessage && (
                <div id="success-message" className="alert alert-success">
                    {successMessage}
                </div>
            )}

            {errorMessage && (
                <div id="error-message" className="alert alert-danger">
                    {errorMessage}
                </div>
            )}

            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>STT</th> {/* Cột cho số thứ tự */}
                        <th>Số tiền</th>
                        <th>Phương thức thanh toán</th>
                        <th>Trạng thái</th>
                        {/* <th>Ngày thanh toán</th> */}
                    </tr>
                </thead>
                <tbody>
                    {renderPaymentHistory()}
                </tbody>
            </table>
        </div>
    );
}

export default PaymentHistory;
