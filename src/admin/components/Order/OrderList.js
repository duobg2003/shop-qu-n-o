import React, { useEffect, useState } from 'react';
import { Button, Modal, Table } from 'react-bootstrap';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Api } from '../../../pages/api/Api';
import { ImageApi } from './../../../pages/api/ImageApi';

// Map English status to Vietnamese translations
const statusTranslations = {
    pending: 'Chờ xử lý',
    processing: 'Đã xác nhận',
    shipped: 'Đang giao hàng',
    delivered: 'Giao hàng thành công',
    cancelled: 'Đã hủy',
};

// Define valid forward transitions
const validTransitions = {
    pending: ['processing', 'cancelled'],
    processing: ['shipped', 'cancelled'],
    shipped: ['delivered', 'cancelled'],
    delivered: [],
    cancelled: [],
};

const OrderList = () => {
    const [orders, setOrders] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [ordersPerPage] = useState(6);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // Fetch orders from API
    const fetchOrders = async () => {
        try {
            const response = await axios.get(`${Api}/admin/orders`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
            Swal.fire({
                icon: 'error',
                text: 'Không thể tải danh sách đơn hàng',
            });
        }
    };

    // Update order status
    const updateOrderStatus = async (orderId, newStatus) => {
        const order = orders.find((o) => o.id === orderId);
        if (order.status === 'cancelled') {
            Swal.fire({
                icon: 'warning',
                text: 'Đơn hàng đã bị hủy, không thể thay đổi trạng thái!',
            });
            return;
        }

        if (!validTransitions[order.status].includes(newStatus)) {
            Swal.fire({
                icon: 'warning',
                text: `Không thể thay đổi trạng thái từ "${statusTranslations[order.status]}" sang "${statusTranslations[newStatus]}"!`,
            });
            return;
        }

        const isConfirm = await Swal.fire({
            title: 'Xác nhận thay đổi?',
            text: `Bạn muốn thay đổi trạng thái đơn hàng thành "${statusTranslations[newStatus]}"?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Có, cập nhật!',
            cancelButtonText: 'Hủy',
        }).then((result) => result.isConfirmed);

        if (!isConfirm) return;

        try {
            const response = await axios.put(
                `${Api}/order/${orderId}/status`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            Swal.fire({
                icon: 'success',
                text: 'Cập nhật trạng thái đơn hàng thành công!',
            });
            setOrders(
                orders.map((order) =>
                    order.id === orderId ? { ...order, status: response.data.order.status } : order
                )
            );
        } catch (error) {
            console.error('Error updating order status:', error);
            Swal.fire({
                icon: 'error',
                text: 'Không thể cập nhật trạng thái đơn hàng',
            });
        }
    };

    // Fetch order details
    const fetchOrderDetails = async (orderId) => {
        try {
            const response = await axios.get(`${Api}/order/${orderId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            setSelectedOrder(response.data);
            setShowModal(true);
        } catch (error) {
            console.error('Error fetching order details:', error);
            Swal.fire({
                icon: 'error',
                text: 'Không thể tải chi tiết đơn hàng',
            });
        }
    };

    // Close modal
    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedOrder(null);
    };

    // Fetch orders on component mount
    useEffect(() => {
        fetchOrders();
    }, []);

    // Pagination logic
    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = orders.slice(indexOfFirstOrder, indexOfLastOrder);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <h2 className="mb-3">Quản lý đơn hàng</h2>
                    <div className="card card-body">
                        <div className="table-responsive">
                            <Table striped bordered hover>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Khách hàng</th>
                                        <th>Tổng tiền</th>
                                        <th>Trạng thái</th>
                                        <th>Ngày đặt</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentOrders.length > 0 ? (
                                        currentOrders.map((order) => (
                                            <tr key={order.id}>
                                                <td>{order.id}</td>
                                                <td>{order.user.name} ({order.user.email})</td>
                                                <td>{parseFloat(order.amount).toFixed(2)} VND</td>
                                                <td>
                                                    <select
                                                        value={order.status}
                                                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                        className="form-select"
                                                        disabled={order.status === 'cancelled' || order.status === 'delivered'}
                                                    >
                                                        <option value={order.status}>{statusTranslations[order.status]}</option>
                                                        {validTransitions[order.status].map((status) => (
                                                            <option key={status} value={status}>
                                                                {statusTranslations[status]}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td>{new Date(order.created_at).toLocaleDateString('vi-VN')}</td>
                                                <td>
                                                    <Button
                                                        variant="info"
                                                        size="sm"
                                                        onClick={() => fetchOrderDetails(order.id)}
                                                        style={{ marginRight: '5px' }}
                                                    >
                                                        Xem chi tiết
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="text-center">
                                                Không có đơn hàng nào
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </Table>
                        </div>
                    </div>
                </div>
                <div className="col-12 mt-3 my-3">
                    <ul className="pagination justify-content-center">
                        {[...Array(Math.ceil(orders.length / ordersPerPage)).keys()].map((number) => (
                            <li key={number} className={`page-item ${currentPage === number + 1 ? 'active' : ''}`}>
                                <button onClick={() => paginate(number + 1)} className="page-link">
                                    {number + 1}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Order Details Modal */}
            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title>Chi tiết đơn hàng #{selectedOrder?.id}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedOrder && (
                        <div>
                            {/* <p>
                <strong>Khách hàng:</strong> {selectedOrder.user.name} ({selectedOrder.user.email})
              </p> */}
                            <p>
                                <strong>Tổng tiền:</strong> {parseFloat(selectedOrder.amount).toFixed(2)} VND
                            </p>
                            <p>
                                <strong>Trạng thái:</strong> {statusTranslations[selectedOrder.status]}
                            </p>
                            <p>
                                <strong>Ngày đặt hàng:</strong>{' '}
                                {new Date(selectedOrder.created_at).toLocaleDateString('vi-VN')}
                            </p>
                            <p>
                                <strong>Ghi chú:</strong> {selectedOrder.note || 'Không có'}
                            </p>
                            <h5>Danh sách sản phẩm:</h5>
                            {selectedOrder.order_items.map((item, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        marginBottom: '10px',
                                        borderBottom: '1px solid #ddd',
                                        paddingBottom: '10px',
                                    }}
                                >
                                    <img
                                        src={`${ImageApi}/img/${item.product.photo}`}
                                        alt={item.product.name}
                                        style={{ width: '100px', height: '100px', objectFit: 'cover', marginRight: '10px' }}
                                    />
                                    <div>
                                        <h6>{item.product.name}</h6>
                                        <p>
                                            <strong>Số lượng:</strong> {item.quantity}
                                        </p>
                                        <p>
                                            <strong>Giá:</strong> {parseFloat(item.price).toFixed(2)} VND
                                        </p>
                                        <p>
                                            <strong>Thương hiệu:</strong> {item.product.brand}
                                        </p>
                                        <p>
                                            <strong>Mô tả:</strong> {item.product.description}
                                        </p>
                                        <p>
                                            <strong>Chi tiết:</strong> {item.product.details}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleCloseModal}>
                        Đóng
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default OrderList;