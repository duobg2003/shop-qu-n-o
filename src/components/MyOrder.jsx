import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Card, Button, Modal } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { Api } from '../pages/api/Api';
import { ImageApi } from '../pages/api/ImageApi';

// Map English status to Vietnamese translations
const statusTranslations = {
    pending: 'Chờ xử lý',
    processing: 'Đã xác nhận',
    shipped: 'Đang giao hàng',
    delivered: 'Giao hàng thành công',
    cancelled: 'Đã hủy',
};

const MyOrder = () => {
    // State declarations
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const userId = localStorage.getItem('userId');

    // Fetch orders from API
    const fetchOrders = async () => {
        try {
            const response = await axios.get(`${Api}/orders?user_id=${userId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            setOrders(response.data);
        } catch (error) {
            console.error('Lỗi khi tải đơn hàng:', error);
            Swal.fire({
                icon: 'error',
                text: 'Không thể tải danh sách đơn hàng',
            });
        } finally {
            setLoading(false);
        }
    };

    // Cancel order
    const cancelOrder = async (orderId) => {
        const isConfirm = await Swal.fire({
            title: 'Xác nhận hủy đơn hàng?',
            text: 'Bạn sẽ không thể hoàn tác hành động này!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Có, hủy đơn!',
            cancelButtonText: 'Không',
        }).then((result) => result.isConfirmed);

        if (!isConfirm) return;

        try {
            await axios.post(
                `${Api}/order/${orderId}/cancel`,
                {},
                {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
                }
            );
            setOrders(
                orders.map((order) =>
                    order.id === orderId ? { ...order, status: 'cancelled' } : order
                )
            );
            Swal.fire({
                icon: 'success',
                text: 'Đơn hàng đã được hủy thành công!',
            });
        } catch (error) {
            console.error('Lỗi khi hủy đơn hàng:', error);
            Swal.fire({
                icon: 'error',
                text: 'Không thể hủy đơn hàng. Vui lòng thử lại!',
            });
        }
    };

    // Open order details modal
    const handleShowDetails = (order) => {
        setSelectedOrder(order);
        setShowModal(true);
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

    return (
        <div className="my-order-page" style={{ padding: '20px' }}>
            <h2>Đơn hàng của tôi</h2>
            {loading ? (
                <div>Đang tải...</div>
            ) : orders.length > 0 ? (
                <Table striped bordered hover responsive>
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Sản phẩm</th>
                            <th>Số lượng</th>
                            <th>Tổng giá</th>
                            <th>Trạng thái</th>
                            <th>Ngày đặt hàng</th>
                            <th>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order, index) => (
                            <tr key={order.id}>
                                <td>{index + 1}</td>
                                <td>
                                    {order.order_items.map((item, idx) => (
                                        <div
                                            key={idx}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                marginBottom: '10px',
                                            }}
                                        >
                                            <Card style={{ width: '200px', marginRight: '10px' }}>
                                                <Card.Img
                                                    variant="top"
                                                    src={`${ImageApi}/img/${item.product.photo}`}
                                                    alt={item.product.name}
                                                    style={{ height: '100px', objectFit: 'cover' }}
                                                />
                                                <Card.Body>
                                                    <Card.Title>{item.product.name}</Card.Title>
                                                    <Card.Text>Giá: {parseFloat(item.price).toFixed(2)} VND</Card.Text>
                                                </Card.Body>
                                            </Card>
                                        </div>
                                    ))}
                                </td>
                                <td>{order.order_items.reduce((sum, item) => sum + item.quantity, 0)}</td>
                                <td>{parseFloat(order.amount).toFixed(2)} VND</td>
                                <td>{statusTranslations[order.status] || order.status}</td>
                                <td>{new Date(order.created_at).toLocaleDateString('vi-VN')}</td>
                                <td>
                                    <Button
                                        variant="info"
                                        size="sm"
                                        onClick={() => handleShowDetails(order)}
                                        style={{ marginRight: '5px' }}
                                    >
                                        Xem chi tiết
                                    </Button>
                                    {order.status === 'pending' && (
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => cancelOrder(order.id)}
                                        >
                                            Hủy đơn
                                        </Button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            ) : (
                <div>Không có đơn hàng nào.</div>
            )}

            {/* Order details modal */}
            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title>Chi tiết đơn hàng #{selectedOrder?.id}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedOrder && (
                        <div>
                            <p>
                                <strong>Tổng giá:</strong> {parseFloat(selectedOrder.amount).toFixed(2)} VND
                            </p>
                            <p>
                                <strong>Trạng thái:</strong> {statusTranslations[selectedOrder.status] || selectedOrder.status}
                            </p>
                            <p>
                                <strong>Ngày đặt hàng:</strong>{' '}
                                {new Date(selectedOrder.created_at).toLocaleDateString('vi-VN')}
                            </p>
                            <h5>Danh sách sản phẩm:</h5>
                            {selectedOrder.order_items.map((item, idx) => (
                                <Card key={idx} style={{ marginBottom: '10px' }}>
                                    <Card.Body>
                                        <Card.Title>{item.product.name}</Card.Title>
                                        <Card.Text>
                                            <p>
                                                <strong>Số lượng:</strong> {item.quantity}
                                            </p>
                                            <p>
                                                <strong>Giá:</strong> {parseFloat(item.price).toFixed(2)} VND
                                            </p>
                                            <p>
                                                <strong>Mô tả:</strong> {item.product.description}
                                            </p>
                                            <p>
                                                <strong>Chi tiết:</strong> {item.product.details}
                                            </p>
                                            <p>
                                                <strong>Thương hiệu:</strong> {item.product.brand}
                                            </p>
                                        </Card.Text>
                                        <Card.Img
                                            src={`${ImageApi}/img/${item.product.photo}`}
                                            alt={item.product.name}
                                            style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                                        />
                                    </Card.Body>
                                </Card>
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

export default MyOrder;