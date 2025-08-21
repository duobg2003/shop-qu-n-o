import React, { useEffect, useState } from 'react';
import { Button, Card, Form, Modal } from 'react-bootstrap';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Api } from '../api/Api';

const MyAccount = () => {
    // State declarations

    const userId = localStorage.getItem('userId');

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showEditAddressModal, setShowEditAddressModal] = useState(false);
    const [showAddAddressModal, setShowAddAddressModal] = useState(false);
    const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
    const [showChangeNameModal, setShowChangeNameModal] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState(null);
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
    const [passwordForm, setPasswordForm] = useState({
        current_password: '',
        new_password: '',
        new_password_confirmation: '',
    });
    const [nameForm, setNameForm] = useState({
        firstName: '',
        lastName: '',
    });

    // Fetch user details
    const fetchUserDetails = async () => {
        try {
            const response = await axios.get(`${Api}/user/default-address/${userId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            setUser(response.data.user);
            // Parse name more robustly
            const nameParts = response.data.user.name.trim().split(/\s+/);
            setNameForm({
                firstName: nameParts[0] || '',
                lastName: nameParts.length > 1 ? nameParts.slice(1).join(' ') : '',
            });
        } catch (error) {
            console.error('Error fetching user details:', error);
            Swal.fire({
                icon: 'error',
                text: 'Không thể tải thông tin tài khoản',
            });
        } finally {
            setLoading(false);
        }
    };

    // Open edit address modal
    const handleEditAddress = (address) => {
        setSelectedAddress(address);
        setAddressForm({
            firstname: address.firstname,
            lastname: address.lastname,
            address: address.address,
            city: address.city,
            country: address.country,
            zip: address.zip,
            telephone: address.telephone,
        });
        setShowEditAddressModal(true);
    };

    // Open add address modal
    const handleAddAddress = () => {
        setAddressForm({
            userId: userId,
            firstname: '',
            lastname: '',
            address: '',
            city: '',
            country: '',
            zip: '',
            telephone: '',
        });
        setShowAddAddressModal(true);
    };

    // Handle address form input changes
    const handleAddressInputChange = (e) => {
        const { name, value } = e.target;
        setAddressForm({ ...addressForm, [name]: value });
    };

    // Handle password form input changes
    const handlePasswordInputChange = (e) => {
        const { name, value } = e.target;
        setPasswordForm({ ...passwordForm, [name]: value });
    };

    // Handle name form input changes
    const handleNameInputChange = (e) => {
        const { name, value } = e.target;
        setNameForm({ ...nameForm, [name]: value });
    };

    // Update address
    const updateAddress = async (e) => {
        e.preventDefault();
        try {
            await axios.put(
                `${Api}/user/address/${selectedAddress.id}`,
                { ...addressForm },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            Swal.fire({
                icon: 'success',
                text: 'Cập nhật địa chỉ thành công!',
            });
            setShowEditAddressModal(false);
            fetchUserDetails();
        } catch (error) {
            console.error('Error updating address:', error);
            Swal.fire({
                icon: 'error',
                text: error.response?.data?.message || 'Không thể cập nhật địa chỉ',
            });
        }
    };

    // Add new address
    const addAddress = async (e) => {
        e.preventDefault();
        try {
            await axios.post(
                `${Api}/user/address`,
                { ...addressForm },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            Swal.fire({
                icon: 'success',
                text: 'Thêm địa chỉ thành công!',
            });
            setShowAddAddressModal(false);
            fetchUserDetails();
        } catch (error) {
            console.error('Error adding address:', error);
            Swal.fire({
                icon: 'error',
                text: error.response?.data?.message || 'Không thể thêm địa chỉ',
            });
        }
    };

    // Change password
    const changePassword = async (e) => {
        e.preventDefault();
        if (passwordForm.new_password !== passwordForm.new_password_confirmation) {
            Swal.fire({
                icon: 'error',
                text: 'Mật khẩu mới và xác nhận mật khẩu không khớp',
            });
            return;
        }
        try {
            await axios.post(
                `${Api}/user/change-password`,
                passwordForm,
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            Swal.fire({
                icon: 'success',
                text: 'Đổi mật khẩu thành công!',
            });
            setShowChangePasswordModal(false);
            setPasswordForm({
                current_password: '',
                new_password: '',
                new_password_confirmation: '',
            });
        } catch (error) {
            console.error('Error changing password:', error);
            Swal.fire({
                icon: 'error',
                text: error.response?.data?.message || 'Không thể đổi mật khẩu',
            });
        }
    };

    // Change name
    const changeName = async (e) => {
        e.preventDefault();
        try {
            await axios.post(
                `${Api}/user/change-name`,
                { name: `${nameForm.firstName} ${nameForm.lastName}`.trim() },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            Swal.fire({
                icon: 'success',
                text: 'Đổi tên thành công!',
            });
            setShowChangeNameModal(false);
            fetchUserDetails();
        } catch (error) {
            console.error('Error changing name:', error);
            Swal.fire({
                icon: 'error',
                text: error.response?.data?.message || 'Không thể đổi tên',
            });
        }
    };

    // Fetch user details on component mount
    useEffect(() => {
        fetchUserDetails();
    }, []);

    return (
        <div className="my-account-page" style={{ padding: '20px' }}>
            <h2>Tài khoản của tôi</h2>
            {loading ? (
                <div>Đang tải...</div>
            ) : user ? (
                <div>
                    <Card className="mb-4">
                        <Card.Body>
                            <Card.Title>Thông tin tài khoản</Card.Title>
                            <p>
                                <strong>Tên:</strong> {user.name}
                            </p>
                            <p>
                                <strong>Email:</strong> {user.email}
                            </p>
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={() => setShowChangeNameModal(true)}
                                style={{ marginRight: '10px' }}
                            >
                                Đổi tên
                            </Button>
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={() => setShowChangePasswordModal(true)}
                            >
                                Đổi mật khẩu
                            </Button>
                        </Card.Body>
                    </Card>

                    <Card>
                        <Card.Body>
                            <Card.Title>Địa chỉ giao hàng</Card.Title>
                            <Button
                                variant="success"
                                size="sm"
                                onClick={handleAddAddress}
                                className="mb-3"
                            >
                                Thêm địa chỉ mới
                            </Button>
                            {user.addresses && user.addresses.length > 0 ? (
                                user.addresses.map((address, idx) => (
                                    <Card key={address.id} className="mb-3">
                                        <Card.Body>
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
                                            <Button
                                                variant="info"
                                                size="sm"
                                                onClick={() => handleEditAddress(address)}
                                            >
                                                Chỉnh sửa địa chỉ
                                            </Button>
                                        </Card.Body>
                                    </Card>
                                ))
                            ) : (
                                <p>Không có địa chỉ nào.</p>
                            )}
                        </Card.Body>
                    </Card>
                </div>
            ) : (
                <div>Không thể tải thông tin tài khoản.</div>
            )}

            {/* Edit Address Modal */}
            <Modal show={showEditAddressModal} onHide={() => setShowEditAddressModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Chỉnh sửa địa chỉ</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={updateAddress}>
                        <Form.Group className="mb-3">
                            <Form.Label>Họ</Form.Label>
                            <Form.Control
                                type="text"
                                name="firstname"
                                value={addressForm.firstname}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Tên</Form.Label>
                            <Form.Control
                                type="text"
                                name="lastname"
                                value={addressForm.lastname}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Địa chỉ</Form.Label>
                            <Form.Control
                                type="text"
                                name="address"
                                value={addressForm.address}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Thành phố</Form.Label>
                            <Form.Control
                                type="text"
                                name="city"
                                value={addressForm.city}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Quốc gia</Form.Label>
                            <Form.Control
                                type="text"
                                name="country"
                                value={addressForm.country}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Mã bưu điện</Form.Label>
                            <Form.Control
                                type="text"
                                name="zip"
                                value={addressForm.zip}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Số điện thoại</Form.Label>
                            <Form.Control
                                type="text"
                                name="telephone"
                                value={addressForm.telephone}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Button variant="primary" type="submit">
                            Cập nhật địa chỉ
                        </Button>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowEditAddressModal(false)}>
                        Đóng
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Add Address Modal */}
            <Modal show={showAddAddressModal} onHide={() => setShowAddAddressModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Thêm địa chỉ mới</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={addAddress}>
                        <Form.Group className="mb-3">
                            <Form.Label>Họ</Form.Label>
                            <Form.Control
                                type="text"
                                name="firstname"
                                value={addressForm.firstname}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Tên</Form.Label>
                            <Form.Control
                                type="text"
                                name="lastname"
                                value={addressForm.lastname}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Địa chỉ</Form.Label>
                            <Form.Control
                                type="text"
                                name="address"
                                value={addressForm.address}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Thành phố</Form.Label>
                            <Form.Control
                                type="text"
                                name="city"
                                value={addressForm.city}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Quốc gia</Form.Label>
                            <Form.Control
                                type="text"
                                name="country"
                                value={addressForm.country}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Mã bưu điện</Form.Label>
                            <Form.Control
                                type="text"
                                name="zip"
                                value={addressForm.zip}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Số điện thoại</Form.Label>
                            <Form.Control
                                type="text"
                                name="telephone"
                                value={addressForm.telephone}
                                onChange={handleAddressInputChange}
                                required
                            />
                        </Form.Group>
                        <Button variant="primary" type="submit">
                            Thêm địa chỉ
                        </Button>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowAddAddressModal(false)}>
                        Đóng
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Change Password Modal */}
            <Modal show={showChangePasswordModal} onHide={() => setShowChangePasswordModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Đổi mật khẩu</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={changePassword}>
                        <Form.Group className="mb-3">
                            <Form.Label>Mật khẩu hiện tại</Form.Label>
                            <Form.Control
                                type="password"
                                name="current_password"
                                value={passwordForm.current_password}
                                onChange={handlePasswordInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Mật khẩu mới</Form.Label>
                            <Form.Control
                                type="password"
                                name="new_password"
                                value={passwordForm.new_password}
                                onChange={handlePasswordInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Xác nhận mật khẩu mới</Form.Label>
                            <Form.Control
                                type="password"
                                name="new_password_confirmation"
                                value={passwordForm.new_password_confirmation}
                                onChange={handlePasswordInputChange}
                                required
                            />
                        </Form.Group>
                        <Button variant="primary" type="submit">
                            Đổi mật khẩu
                        </Button>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowChangePasswordModal(false)}>
                        Đóng
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Change Name Modal */}
            <Modal show={showChangeNameModal} onHide={() => setShowChangeNameModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Đổi tên</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={changeName}>
                        <Form.Group className="mb-3">
                            <Form.Label>Họ</Form.Label>
                            <Form.Control
                                type="text"
                                name="firstName"
                                value={nameForm.firstName}
                                onChange={handleNameInputChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Tên</Form.Label>
                            <Form.Control
                                type="text"
                                name="lastName"
                                value={nameForm.lastName}
                                onChange={handleNameInputChange}
                                required
                            />
                        </Form.Group>
                        <Button variant="primary" type="submit">
                            Đổi tên
                        </Button>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowChangeNameModal(false)}>
                        Đóng
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default MyAccount;