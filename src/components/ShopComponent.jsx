import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Api } from './../pages/api/Api';
import ProductItemComponent from './ProductItemComponent';
import { Link } from 'react-router-dom';

const ShopComponent = ({ title, addToCart }) => {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [categories, setCategories] = useState([]);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categoryPages, setCategoryPages] = useState({});

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (categories.length > 0) {
      const defaultCategory = categories[0].id;
      setCurrentCategory(defaultCategory);
      setCurrentPage(1);
      fetchProducts(1, defaultCategory);
    }
  }, [categories]);

  useEffect(() => {
    if (currentCategory !== null) {
      fetchProducts(currentPage, currentCategory);
    }
  }, [currentPage, currentCategory]);




  const fetchProducts = async (page, categoryId) => {
    setLoading(true);
    try {
      const response = await axios.get(`${Api}/product/categories/${categoryId}/new?page=${page}`);
      console.log('API Response:', response.data);

      const productData = response.data.data || [];
      setProducts(productData);
      console.log("NOne", productData);

      setLastPage(response.data.last_page || 1);
      setCategoryPages(prevState => ({
        ...prevState,
        [categoryId]: [page, response.data.last_page]
      }));

    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);  // Trả về rỗng nếu có lỗi
      setLastPage(1);   // Đặt trang cuối về 1 nếu có lỗi
    } finally {
      setLoading(false);
    }
  };


  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${Api}/product/categories`);
      console.log('Fetched categories:', response.data);
      setCategories(response.data || []);
    } catch (error) {
      console.error('Error fetching categories', error);
      setCategories([]);
    }
  };


  const handleClick = (categoryId) => {
    setCurrentCategory(categoryId);
    setCurrentPage(1); // Khi chọn danh mục mới, reset lại trang về 1
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const chunkArray = (array, size) => {
    if (!array) return [];
    const chunkedArr = [];
    for (let i = 0; i < array.length; i += size) {
      chunkedArr.push(array.slice(i, i + size));
    }
    return chunkedArr;
  };

  const productRows = chunkArray(products, 3); // Chia thành các hàng, mỗi hàng 3 sản phẩm



  return (
    <div>
      <div id="breadcrumb" className="section">
        <div className="container">
          <div className="col-md-12">
            <div className="section-title">
              <h3 className="title">Danh mục sản phẩm</h3>
              <div className="section-nav">
                <ul className="section-tab-nav tab-nav">
                  {categories.map(category => (
                    <li key={category.id} className={category.id === currentCategory ? "active" : ""}>
                      <Link key={category.id} onClick={() => handleClick(category.id)}>
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProductItemComponent loading={loading} products={products} productRows={productRows} />

      <div className="pagination">
        {Array.from({ length: lastPage }, (_, index) => (
          <button
            key={index}
            onClick={() => handlePageChange(index + 1)}
            className={currentPage === index + 1 ? 'active' : ''}
          >
            {index + 1}
          </button>
        ))}
      </div>

    </div>
  );
};

export default ShopComponent;
