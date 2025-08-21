// src/components/SearchResultPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Api } from '../pages/api/Api';
import { ImageApi } from '../pages/api/ImageApi';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Modal, Button, Card, Form, Row, Col } from 'react-bootstrap';
import './searchResultPage.css';

const SearchResultPage = () => {
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const { searchTerm } = useParams();
    const navigate = useNavigate();

    // Quick View States
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [cartLoading, setCartLoading] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [product, setProduct] = useState({});
    const [stocks, setStocks] = useState([]);
    const [loadingProduct, setLoadingProduct] = useState(false);
    const [showQuickView, setShowQuickView] = useState(false);

    // Fetch search results
    useEffect(() => {
        if (!searchTerm) {
            setError('No search term specified.');
            setLoading(false);
            return;
        }

        const fetchSearchResults = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`${Api}/search`, {
                    params: { searchTerm, page },
                });
                setSearchResults(response.data.data || []);
                setTotalResults(response.data.total || 0);
                setTotalPages(response.data.last_page || 1);
                setLoading(false);
            } catch (error) {
                setError(error.response?.data?.message || 'An error occurred while fetching search results.');
                setLoading(false);
            }
        };

        fetchSearchResults();
    }, [searchTerm, page]);

    // Fetch product details for quick view
    const fetchProduct = async (id) => {
        setLoadingProduct(true);
        try {
            const response = await axios.get(`${Api}/products/${id}`);
            setProduct(response.data);
            setStocks(response.data.stocks || []);
        } catch (error) {
            toast.error('Error fetching product details.');
            console.error('Error fetching product details:', error);
        } finally {
            setLoadingProduct(false);
        }
    };

    // Handle adding to cart
    const handleAddToCart = async (productId) => {
        setCartLoading(true);
        await fetchProduct(productId);

        if (!stocks || !Array.isArray(stocks)) {
            toast.error('No stock information available.');
            setCartLoading(false);
            return;
        }

        const stockItem = stocks.find((item) => item.size === selectedSize && item.color === selectedColor);
        if (!stockItem) {
            toast.error('Please select a valid size and color.');
            setCartLoading(false);
            return;
        }

        if (localStorage.getItem('token')) {
            // Authenticated user: Add to cart via API
            try {
                const response = await axios.post(
                    `${Api}/product/cart-list`,
                    { stockId: stockItem.id, quantity },
                    {
                        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
                    }
                );
                setCartCount(response.data);
                toast.success('Đã thêm sản phẩm vào giỏ hàng!');
                setShowQuickView(false);
            } catch (error) {
                toast.error('Lỗi khi thêm vào giỏ hàng!');
                console.error('Error adding to cart:', error);
            } finally {
                setCartLoading(false);
            }
        } else {
            // Unauthenticated user: Add to cart in localStorage
            let cartItem = [{ stock_id: stockItem.id, quantity }];
            let items = [];

            if (localStorage.getItem('cartList')) {
                items = JSON.parse(localStorage.getItem('cartList'));
                const existingItem = items.find((item) => item[0].stock_id === stockItem.id);
                if (existingItem) {
                    existingItem[0].quantity += quantity;
                    cartItem = null;
                }
            }

            if (cartItem) {
                items.unshift(cartItem);
            }

            setCartCount(items.length);
            localStorage.setItem('cartList', JSON.stringify(items));
            toast.success('Đã thêm sản phẩm vào giỏ hàng!');
            setCartLoading(false);
            setShowQuickView(false);
        }
    };

    // Handle quick view
    const handleShowQuickView = async (productId) => {
        await fetchProduct(productId);
        setSelectedSize('');
        setSelectedColor('');
        setQuantity(1);
        setShowQuickView(true);
    };

    const handleCloseQuickView = () => {
        setShowQuickView(false);
    };

    // Navigate to product detail page
    const handleNameClick = (productId) => {
        navigate(`/product/${productId}`);
    };

    // Handle pagination
    const handlePageChange = (newPage) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="section">
            <ToastContainer />
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 90px',
                    marginBottom: '30px',
                }}
            >
                <h4>Kết quả tìm kiếm cho "{searchTerm}"</h4>
                <h4>{totalResults} sản phẩm</h4>
            </div>

            <div className="popular-items">
                <div className="container">
                    {error ? (
                        <div className="text-center py-5">
                            <h4>{error}</h4>
                        </div>
                    ) : loading ? (
                        <div className="row">
                            {[...Array(6)].map((_, index) => (
                                <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6" key={index}>
                                    <div className="single-popular-items mb-50 text-center">
                                        <div className="popular-img skeleton" style={{ height: '200px', background: '#eee' }} />
                                        <div className="popular-caption">
                                            <h3 className="skeleton" style={{ width: '80%', height: '25px', background: '#eee' }} />
                                            <span className="skeleton" style={{ width: '60%', height: '20px', background: '#eee' }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : searchResults.length > 0 ? (
                        <div className="row">
                            {searchResults.map((product) => (
                                <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6" key={product.id}>
                                    <div className="single-popular-items mb-50 text-center">
                                        <div className="popular-img">
                                            <img
                                                src={`${ImageApi}/img/${product.photo}`}
                                                alt={product.name}
                                                loading="lazy"
                                            />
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
                                                onClick={() => handleNameClick(product.id)}
                                            >
                                                {product.name}
                                            </h3>
                                            <span>
                                                Giá:{' '}
                                                {new Date(product.sale_expires).getTime() > new Date().getTime() ? (
                                                    <>
                                                        {(product.price - product.price * product.sale).toLocaleString('vi-VN')} đ
                                                        <del style={{ marginLeft: '10px', color: '#999' }}>
                                                            {product.price.toLocaleString('vi-VN')} đ
                                                        </del>
                                                    </>
                                                ) : (
                                                    product.price.toLocaleString('vi-VN') + ' đ'
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-5">
                            <h4>Không tìm thấy sản phẩm nào cho "{searchTerm}"</h4>
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="pagination text-center mt-4">
                            <Button
                                variant="outline-primary"
                                disabled={page === 1}
                                onClick={() => handlePageChange(page - 1)}
                                className="me-2"
                            >
                                Previous
                            </Button>
                            <span>
                                Page {page} of {totalPages}
                            </span>
                            <Button
                                variant="outline-primary"
                                disabled={page === totalPages}
                                onClick={() => handlePageChange(page + 1)}
                                className="ms-2"
                            >
                                Next
                            </Button>
                        </div>
                    )}
                </div>

                {/* Quick View Modal */}
                <Modal show={showQuickView} onHide={handleCloseQuickView} size="lg" centered>
                    <Modal.Header closeButton>
                        <Modal.Title>Xem nhanh - {product.name}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        {loadingProduct ? (
                            <div className="text-center">Loading product details...</div>
                        ) : (
                            <Card className="p-3">
                                <Row>
                                    <Col md={6}>
                                        <Card.Img
                                            variant="top"
                                            src={`${ImageApi}/img/${product.photo}`}
                                            alt={product.name}
                                            className="img-fluid"
                                        />
                                    </Col>
                                    <Col md={6}>
                                        <Card.Body>
                                            <Card.Title>{product.name}</Card.Title>
                                            <Card.Text>{product.description || 'No description available.'}</Card.Text>
                                            <h5>
                                                Giá:{' '}
                                                {new Date(product.sale_expires).getTime() > new Date().getTime()
                                                    ? (product.price - product.price * product.sale).toLocaleString('vi-VN')
                                                    : product.price?.toLocaleString('vi-VN')}{' '}
                                                đ
                                            </h5>

                                            <Form.Group className="mb-3">
                                                <Form.Label>Chọn kích thước</Form.Label>
                                                <Form.Control
                                                    as="select"
                                                    value={selectedSize}
                                                    onChange={(e) => setSelectedSize(e.target.value)}
                                                >
                                                    <option value="">Chọn kích thước</option>
                                                    {stocks.map((stock) => (
                                                        <option key={stock.id} value={stock.size}>
                                                            {stock.size}
                                                        </option>
                                                    ))}
                                                </Form.Control>
                                            </Form.Group>

                                            <Form.Group className="mb-3">
                                                <Form.Label>Chọn màu</Form.Label>
                                                <Form.Control
                                                    as="select"
                                                    value={selectedColor}
                                                    onChange={(e) => setSelectedColor(e.target.value)}
                                                >
                                                    <option value="">Chọn màu</option>
                                                    {stocks.map((stock) => (
                                                        <option key={stock.id} value={stock.color}>
                                                            {stock.color}
                                                        </option>
                                                    ))}
                                                </Form.Control>
                                            </Form.Group>

                                            <Form.Group className="mb-3">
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
                                                onClick={() => handleAddToCart(product.id)}
                                                disabled={cartLoading || !selectedSize || !selectedColor}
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
        </div>
    );
};

export default SearchResultPage;