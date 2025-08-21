import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Api } from './../pages/api/Api';
import { ImageApi } from '../pages/api/ImageApi';
import { Button, Form, Row, Col } from 'react-bootstrap';

const ProductDetailsComponent = () => {
  const { id } = useParams(); // lấy id từ URL
  const [product, setProduct] = useState({});
  const [stocks, setStocks] = useState([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [cartLoading, setCartLoading] = useState(false);

  // Hàm lấy chi tiết sản phẩm
  const fetchProductDetails = async () => {
    try {
      const response = await axios.get(`${Api}/products/${id}`);
      setProduct(response.data);
      setStocks(response.data.stocks || []);
    } catch (error) {
      console.error('Error fetching product details:', error);
    }
  };

  // Gọi API lấy chi tiết sản phẩm khi component được render lần đầu
  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  // Hàm xử lý thêm vào giỏ hàng
  const handleAddToCart = async () => {
    setCartLoading(true);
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
        console.log('Thêm vào giỏ hàng thành công:', response.data);
        setCartLoading(false);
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

      localStorage.setItem('cartList', JSON.stringify(items));
      setCartLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Area */}
      <div className="slider-area ">
        <div className="single-slider slider-height2 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="hero-cap text-center">
                  <h2>Chi tiết sản phẩm</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Single Product Area */}
      <div className="product_image_area">
        <div className="container">
          <Row className="justify-content-center">
            <Col lg={6} md={6}>
              <div className="product_img_slide">
                <img
                  src={`${ImageApi}/img/${product.photo}`}
                  alt={product.photo}
                  className="img-fluid"
                />
              </div>
            </Col>
            <Col lg={6} md={6}>
              <div className="single_product_text text-center">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <h4>Giá: {product.price?.toLocaleString('vi-VN')} đ </h4>

                {/* Chọn Size */}
                <Form.Group>
                  <Form.Label>Chọn size</Form.Label>
                  <Form.Control
                    as="select"
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                  >
                    <option value="">Chọn size</option>
                    {stocks.map(stock => (
                      <option key={stock.id} value={stock.size}>{stock.size}</option>
                    ))}
                  </Form.Control>
                </Form.Group>

                {/* Chọn Màu */}
                <Form.Group>
                  <Form.Label>Chọn màu</Form.Label>
                  <Form.Control
                    as="select"
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                  >
                    <option value="">Chọn màu</option>
                    {stocks.map(stock => (
                      <option key={stock.id} value={stock.color}>{stock.color}</option>
                    ))}
                  </Form.Control>
                </Form.Group>

                {/* Chọn Số Lượng */}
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
                  onClick={handleAddToCart}
                  disabled={cartLoading}
                  className="mt-3"
                >
                  {cartLoading ? 'Đang thêm...' : 'Thêm vào giỏ hàng'}
                </Button>
              </div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Phần đăng ký nhận thông tin khuyến mãi */}
      <section className="subscribe_part section_padding">
        <div className="container">
          <Row className="justify-content-center">
            <Col lg={8}>
              <div className="subscribe_part_content text-center">
                <h2>Nhận thông tin khuyến mãi & cập nhật!</h2>
                <p>Đăng ký để nhận thông tin về sản phẩm mới và khuyến mãi.</p>
                <Form inline className="subscribe_form">
                  <Form.Control type="email" placeholder="Nhập email của bạn" className="mr-2" />
                  <Button className="btn_1">Đăng ký</Button>
                </Form>
              </div>
            </Col>
          </Row>
        </div>
      </section>
    </div>
  );
};

export default ProductDetailsComponent;
