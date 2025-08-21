
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Api } from '../pages/api/Api';
import { Modal, Button, Card, Form, Row, Col } from 'react-bootstrap';
import { ImageApi } from '../pages/api/ImageApi';

const ProductAllCompoment = () => {
    const navigate = useNavigate();
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [cartLoading, setCartLoading] = useState(false);
    const [cartCount, setCartCount] = useState('');
    const [product, setProduct] = useState([]);
    const [stocks, setStocks] = useState([]);
    const [loadingProduct, setLoadingProduct] = useState(false);
    const [showQuickView, setShowQuickView] = useState(false);


    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const response = await axios.get(`${Api}/products`);
                setProducts(response.data);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);



    const fetchProductAo = async (id) => {
        setLoadingProduct(true);
        try {
            const response = await axios.get(`${Api}/products/${id}`);
            setProduct(response.data);
            setStocks([...response.data.stocks]);
        } catch (error) {
            console.error('Error fetching product details:', error);
        } finally {
            setLoadingProduct(false);
        }
    };

    const handleClick = async (productId) => {
        setCartLoading(true);
        await fetchProductAo(productId);

        if (!stocks || !Array.isArray(stocks)) {
            console.error('Stocks is undefined or not an array');
            setCartLoading(false);
            return;
        }

        let stockItem = stocks.find(item => item.size === selectedSize && item.color === selectedColor);
        if (!stockItem) {
            console.error('No stock found for the selected size and color');
            setCartLoading(false);
            return;
        }

        if (localStorage.getItem('token')) {
            axios.post(`${Api}/product/cart-list`, {
                stockId: stockItem.id,
                quantity: quantity
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            }).then(response => {
                setCartCount(response.data);
                setCartLoading(false);
                setShowQuickView(false); // Đóng modal sau khi thêm thành công
            }).catch(error => {
                console.error('Error adding to cart:', error);
                setCartLoading(false);
            });
        } else {
            let cartItem = [{ 'stock_id': stockItem.id, 'quantity': quantity }];
            let items = [];

            if (localStorage.getItem('cartList')) {
                items = JSON.parse(localStorage.getItem('cartList'));
                items.map(item => {
                    if (item[0].stock_id === stockItem.id) {
                        item[0].quantity += quantity;
                        cartItem = null;
                    }
                });
            }

            if (cartItem) {
                items.unshift(cartItem);
            }

            setCartCount(items.length);
            localStorage.setItem('cartList', JSON.stringify(items));
            setCartLoading(false);
            setShowQuickView(false); // Đóng modal sau khi thêm sản phẩm vào giỏ hàng
        }
    };

    const handleShowQuickView = async (productId) => {
        await fetchProductAo(productId);
        setShowQuickView(true);
    };

    const handleCloseQuickView = () => {
        setShowQuickView(false);
    };

    const handleNameClick = (productId) => {
        navigate(`/product/${productId}`);
    };

    return (
        <div className="popular-items">
            <div className="container">
                <div className="row">
                    {loading ? (
                        <div>Loading...</div>
                    ) : products.length > 0 ? (
                        products.map((product, index) => (
                            <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6" key={index}>
                                <div className="single-popular-items mb-50 text-center">
                                    <div className="popular-img">
                                        <img src={`${ImageApi}/img/${product.photo}`} alt={product.photo} />
                                        <div className="img-cap">
                                            <span
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => handleShowQuickView(product.id)}
                                            >
                                                Xem nhanh
                                            </span>
                                        </div>
                                        <div className="favorit-items">
                                            <span className="flaticon-heart" />
                                        </div>
                                    </div>
                                    <div className="popular-caption">
                                        <h3
                                            style={{ cursor: 'pointer' }}
                                            onClick={() => handleNameClick(product.id)} // Thêm sự kiện nhấn vào tên sản phẩm
                                        >
                                            {product.name}
                                        </h3>
                                        <span>{product.price?.toLocaleString('vi-VN')} đ </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div>No products found.</div>
                    )}
                </div>
            </div>

            {/* Modal Quick View */}
            <Modal show={showQuickView} onHide={handleCloseQuickView} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>Quick View - {product.name}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {loadingProduct ? (
                        <div>Loading product details...</div>
                    ) : (
                        <Card className="p-3">
                            <Row>
                                <Col md={6}>
                                    <Card.Img
                                        variant="top"
                                        src={`${ImageApi}/img/${product.photo}`}
                                        alt={product.photo}
                                        className="img-fluid"
                                    />
                                </Col>
                                <Col md={6}>
                                    <Card.Body>
                                        <Card.Title>{product.name}</Card.Title>
                                        <Card.Text>{product.description}</Card.Text>
                                        <h5>Giá: {product.price?.toLocaleString('vi-VN')} đ </h5>

                                        <Form.Group>
                                            <Form.Label>Chọn kích thước</Form.Label>
                                            <Form.Control as="select" value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                                                <option value="">Chọn kích thước</option>
                                                {stocks.map(stock => (
                                                    <option key={stock.id} value={stock.size}>{stock.size}</option>
                                                ))}
                                            </Form.Control>
                                        </Form.Group>

                                        <Form.Group>
                                            <Form.Label>Chọn màu</Form.Label>
                                            <Form.Control as="select" value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}>
                                                <option value="">Chọn màu</option>
                                                {stocks.map(stock => (
                                                    <option key={stock.id} value={stock.color}>{stock.color}</option>
                                                ))}
                                            </Form.Control>
                                        </Form.Group>

                                        <Form.Group>
                                            <Form.Label>Số lượng</Form.Label>
                                            <Form.Control
                                                type="number"
                                                value={quantity}
                                                onChange={(e) => setQuantity(Number(e.target.value))}
                                                min="1"
                                                style={{ width: '100px' }}
                                            />
                                        </Form.Group>

                                        <Button
                                            variant="primary"
                                            onClick={() => handleClick(product.id)}
                                            disabled={cartLoading}
                                            className="mt-3"
                                        >
                                            {cartLoading ? 'Đang thêm...' : 'Thêm vào giỏ hàng'}
                                        </Button>
                                    </Card.Body>
                                </Col>
                            </Row>
                        </Card>
                    )}
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default ProductAllCompoment;
