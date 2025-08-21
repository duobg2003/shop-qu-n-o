import React, { useEffect, useState } from 'react';
import { Button, Modal, Table, Form } from 'react-bootstrap';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Api } from '../../../pages/api/Api';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(6);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    address: '',
    city: '',
    country: '',
    zip: '',
    telephone: '',
    is_admin: false,
  });

  // Fetch users with total order amount
  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${Api}/admin/users-with-order-total`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setUsers(response.data.users);
    } catch (error) {
      console.error('Error fetching users:', error);
      Swal.fire({
        icon: 'error',
        text: 'Không thể tải danh sách người dùng',
      });
    }
  };

  // Fetch user details
  const fetchUserDetails = async (userId) => {
    try {
      const response = await axios.get(`${Api}/admin/user/${userId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setSelectedUser(response.data.user);
      setShowDetailsModal(true);
    } catch (error) {
      console.error('Error fetching user details:', error);
      Swal.fire({
        icon: 'error',
        text: 'Không thể tải chi tiết người dùng',
      });
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  // Create new user
  const createUser = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${Api}/admin/create-user`,
        formData,
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      Swal.fire({
        icon: 'success',
        text: 'Tạo người dùng thành công!',
      });
      setShowCreateModal(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        address: '',
        city: '',
        country: '',
        zip: '',
        telephone: '',
        is_admin: false,
      });
      fetchUsers(); // Refresh user list
    } catch (error) {
      console.error('Error creating user:', error);
      Swal.fire({
        icon: 'error',
        text: error.response?.data?.message || 'Không thể tạo người dùng',
      });
    }
  };

  // Close details modal
  const handleCloseDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedUser(null);
  };

  // Close create modal
  const handleCloseCreateModal = () => {
    setShowCreateModal(false);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      address: '',
      city: '',
      country: '',
      zip: '',
      telephone: '',
      is_admin: false,
    });
  };

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          <h2 className="mb-3">Quản lý người dùng</h2>
          <Button
            variant="primary"
            className="mb-3"
            onClick={() => setShowCreateModal(true)}
          >
            Tạo người dùng mới
          </Button>
          <div className="card card-body">
            <div className="table-responsive">
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tên</th>
                    <th>Email</th>
                    <th>Tổng tiền đơn hàng</th>
                    <th>Ngày tạo</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {currentUsers.length > 0 ? (
                    currentUsers.map((user) => (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{parseFloat(user.total_order_amount).toFixed(2)} VND</td>
                        <td>{new Date(user.created_at).toLocaleDateString('vi-VN')}</td>
                        <td>
                          <Button
                            variant="info"
                            size="sm"
                            onClick={() => fetchUserDetails(user.id)}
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
                        Không có người dùng nào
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
            {[...Array(Math.ceil(users.length / usersPerPage)).keys()].map((number) => (
              <li key={number} className={`page-item ${currentPage === number + 1 ? 'active' : ''}`}>
                <button onClick={() => paginate(number + 1)} className="page-link">
                  {number + 1}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* User Details Modal */}
      <Modal show={showDetailsModal} onHide={handleCloseDetailsModal}>
        <Modal.Header closeButton>
          <Modal.Title>Chi tiết người dùng #{selectedUser?.id}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedUser && (
            <div>
              <p>
                <strong>Tên:</strong> {selectedUser.name}
              </p>
              <p>
                <strong>Email:</strong> {selectedUser.email}
              </p>
              <p>
                <strong>Ngày tạo:</strong>{' '}
                {new Date(selectedUser.created_at).toLocaleDateString('vi-VN')}
              </p>
              <p>
                <strong>Tổng tiền đơn hàng:</strong>{' '}
                {parseFloat(selectedUser.total_order_amount || 0).toFixed(2)} VND
              </p>
              <h5>Địa chỉ:</h5>
              {selectedUser.addresses && selectedUser.addresses.length > 0 ? (
                selectedUser.addresses.map((address, idx) => (
                  <div
                    key={idx}
                    style={{
                      borderBottom: '1px solid #ddd',
                      paddingBottom: '10px',
                      marginBottom: '10px',
                    }}
                  >
                    <p>
                      <strong>Họ tên:</strong> {address.firstname} {address.lastname}
                    </p>
                    <p>
                      <strong>Địa chỉ:</strong> {address.address}
                    </p>
                    <p>
                      <strong>Thành phố:</strong> {address.city}
                    </p>
                    <p>
                      <strong>Quốc gia:</strong> {address.country}
                    </p>
                    <p>
                      <strong>Mã bưu điện:</strong> {address.zip}
                    </p>
                    <p>
                      <strong>Số điện thoại:</strong> {address.telephone}
                    </p>
                  </div>
                ))
              ) : (
                <p>Không có địa chỉ</p>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseDetailsModal}>
            Đóng
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Create User Modal */}
      <Modal show={showCreateModal} onHide={handleCloseCreateModal}>
        <Modal.Header closeButton>
          <Modal.Title>Tạo người dùng mới</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={createUser}>
            <Form.Group className="mb-3">
              <Form.Label>Họ</Form.Label>
              <Form.Control
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Tên</Form.Label>
              <Form.Control
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Mật khẩu</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Địa chỉ</Form.Label>
              <Form.Control
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Thành phố</Form.Label>
              <Form.Control
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Quốc gia</Form.Label>
              <Form.Control
                type="text"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Mã bưu điện</Form.Label>
              <Form.Control
                type="text"
                name="zip"
                value={formData.zip}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Số điện thoại</Form.Label>
              <Form.Control
                type="text"
                name="telephone"
                value={formData.telephone}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Là quản trị viên"
                name="is_admin"
                checked={formData.is_admin}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              Tạo người dùng
            </Button>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseCreateModal}>
            Đóng
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default UserList;