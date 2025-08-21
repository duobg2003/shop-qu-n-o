
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { connect } from 'react-redux'; // Import connect từ redux
import { Api } from '../api/Api';

const Login = ({ setUser }) => {
    // Khai báo state cho form đăng nhập
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null); // Trạng thái lỗi
    const [loading, setLoading] = useState(false); // Trạng thái loading

    // Xử lý khi người dùng thay đổi input
    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'email') setEmail(value);
        if (name === 'password') setPassword(value);
    };

    // Hàm xử lý đăng nhập
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post(`${Api}/login`, { email, password });
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('userId', response.data.user.id);
            localStorage.setItem('role_id', response.data.user.role_id);


            setUser(response.data.user); // Lưu thông tin người dùng vào Redux store
            setLoading(false);

            // Chuyển hướng về trang chính sau khi đăng nhập
            window.location.href = '/'; // Chuyển hướng về trang chủ
        } catch (error) {
            setLoading(false);
            if (error.response) {
                setError(error.response.data.message || 'Có lỗi xảy ra!');
            } else {
                setError('Có lỗi xảy ra, vui lòng thử lại!');
            }
        }
    };


    return (
        <div>
            {/* Bắt Đầu Khu Vực Hero */}
            {/* <div className="slider-area ">
                <div className="single-slider slider-height2 d-flex align-items-center">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-12">
                                <div className="hero-cap text-center">
                                    <h2>Đăng Nhập</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}
            {/* Kết Thúc Khu Vực Hero */}

            {/*================ Khu Vực Đăng Nhập Bắt Đầu =================*/}
            <section className="login_part ">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-6">
                            <div className="login_part_text text-center">
                                <div className="login_part_text_iner">
                                    <h2>Mới Đến Cửa Hàng Của Chúng Tôi?</h2>
                                    <p>Có những tiến bộ đáng kể trong khoa học và công nghệ mỗi ngày, một ví dụ tốt là</p>
                                    <Link to="/register" className="btn_3">Tạo Tài Khoản</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="login_part_form">
                                <div className="login_part_form_iner">
                                    <h3>Chào Mừng Trở Lại! <br />
                                        Vui Lòng Đăng Nhập Ngay</h3>
                                    {/* Form đăng nhập */}
                                    <form className="row contact_form" onSubmit={handleSubmit} noValidate="novalidate">
                                        <div className="col-md-12 form-group p_star">
                                            <input
                                                type="email"
                                                className="form-control"
                                                id="name"
                                                name="email"
                                                value={email}
                                                onChange={handleChange}
                                                placeholder="Tên Đăng Nhập"
                                                required
                                            />
                                        </div>
                                        <div className="col-md-12 form-group p_star">
                                            <input
                                                type="password"
                                                className="form-control"
                                                id="password"
                                                name="password"
                                                value={password}
                                                onChange={handleChange}
                                                placeholder="Mật Khẩu"
                                                required
                                            />
                                        </div>
                                        <div className="col-md-12 form-group">
                                            <div className="creat_account d-flex align-items-center">
                                                <input type="checkbox" id="f-option" name="selector" />
                                                <label htmlFor="f-option">Ghi nhớ tôi</label>
                                            </div>
                                            <button type="submit" className="btn_3" disabled={loading}>
                                                {loading ? 'Đang đăng nhập...' : 'Đăng Nhập'}
                                            </button>
                                            <a className="lost_pass" href="#">Quên Mật Khẩu?</a>
                                        </div>
                                        {/* Hiển thị lỗi nếu có */}
                                        {error && (
                                            <div className="col-md-12 form-group">
                                                <div className="alert alert-danger" role="alert">
                                                    {error}
                                                </div>
                                            </div>
                                        )}
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*================ Khu Vực Đăng Nhập Kết Thúc =================*/}
        </div>
    );
};

// Kết nối với Redux
const mapDispatchToProps = (dispatch) => ({
    setUser: (user) => dispatch({ type: 'USER', value: user }), // Thêm hàm setUser
});

export default connect(null, mapDispatchToProps)(Login);
