import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { connect } from 'react-redux';
import { Api } from './../api/Api';

const Register = (props) => {
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [errorKeys, setErrorKeys] = useState([]);
    const [error, setError] = useState({});
    const [success, setSuccess] = useState(false); // State to track success message
    const navigate = useNavigate(); // Initialize useNavigate

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(false); // Reset success message on submit

        axios.post(`${Api}/register`, {
            name: name,
            email: email,
            password: password,
            password_confirmation: passwordConfirm
        })
            .then((result) => {
                localStorage.setItem('token', result.data.token);
                props.addUser(result.data.user);
                setLoading(false);
                setSuccess(true); // Set success message
                // Automatically redirect to login page after 2 seconds
                setTimeout(() => {
                    navigate('/login'); // Redirect to login page
                }, 2000);
            })
            .catch((err) => {
                setLoading(false);
                if (err.response && err.response.data) {
                    try {
                        const parsedError = JSON.parse(err.response.data);
                        setErrorKeys(Object.keys(parsedError));
                        setError(parsedError);
                    } catch (parseError) {
                        setErrorKeys(['non_field_errors']);
                        setError({ non_field_errors: 'Đã xảy ra lỗi bất ngờ. Vui lòng thử lại sau.' });
                    }
                } else {
                    setErrorKeys(['general']);
                    setError({ general: 'Có lỗi xảy ra. Vui lòng thử lại sau.' });
                }
            });
    };

    const handleChange = ({ target }) => {
        const { name, value } = target;
        if (name === 'name') setName(value);
        if (name === 'email') setEmail(value);
        if (name === 'password') setPassword(value);
        if (name === 'password_confirmation') setPasswordConfirm(value);
    };

    return (
        <div>
            {/* Bắt Đầu Khu Vực Hero */}
            {/* <div className="slider-area">
        <div className="single-slider slider-height2 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="hero-cap text-center">
                  <h2>Đăng Ký</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
            {/* Kết Thúc Khu Vực Hero */}

            {/*================ Khu Vực Đăng Ký Bắt Đầu =================*/}
            <section className="login_part ">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-6">
                            <div className="login_part_text text-center">
                                <div className="login_part_text_iner">
                                    <h2>Đã có tài khoản?</h2>
                                    <p>Nếu bạn đã có tài khoản, vui lòng đăng nhập để tiếp tục trải nghiệm dịch vụ của chúng tôi.</p>
                                    <Link to="/login" className="btn_3">Đăng Nhập</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="login_part_form">
                                <div className="login_part_form_iner">
                                    <h3>Chào Mừng! <br /> Vui Lòng Đăng Ký Ngay</h3>
                                    <form className="row contact_form" onSubmit={handleSubmit}>
                                        {success && (
                                            <div className="form-alert">
                                                <div className="alert alert-success">
                                                    Tạo tài khoản thành công! Chuyển hướng đến trang đăng nhập...
                                                </div>
                                            </div>
                                        )}
                                        {errorKeys.length > 0 && errorKeys.map((key) => (
                                            <div className="form-alert" key={key}>
                                                <div className="alert alert-danger">
                                                    <i className="fa fa-exclamation-triangle"></i> {error[key]}
                                                </div>
                                            </div>
                                        ))}
                                        <div className="col-md-12 form-group p_star">
                                            <input type="text" className="form-control" id="name" name="name" placeholder="Tên Đăng Nhập" onChange={handleChange} required />
                                        </div>
                                        <div className="col-md-12 form-group p_star">
                                            <input type="email" className="form-control" id="email" name="email" placeholder="Email" onChange={handleChange} required />
                                        </div>
                                        <div className="col-md-12 form-group p_star">
                                            <input type="password" className="form-control" id="password" name="password" placeholder="Mật Khẩu" onChange={handleChange} required />
                                        </div>
                                        <div className="col-md-12 form-group p_star">
                                            <input type="password" className="form-control" id="password_confirmation" name="password_confirmation" placeholder="Nhập Lại Mật Khẩu" onChange={handleChange} required />
                                        </div>
                                        <div className="col-md-12 form-group">
                                            <button type="submit" value="submit" className="btn_3">
                                                {loading ? (
                                                    <div className="align-middle">
                                                        {/* <Spinner as="span" animation="grow" size="sm" role="status" aria-hidden="true" />
                            <span>Đang Đăng Ký...</span> */}
                                                        Đang Đăng Ký...
                                                    </div>
                                                ) : (
                                                    <span>Đăng Ký</span>
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*================ Khu Vực Đăng Ký Kết Thúc =================*/}
        </div>
    );
}

const mapDispatchToProps = dispatch => {
    return {
        addUser: (user) => dispatch({ type: 'USER', value: user })
    };
};

export default connect(null, mapDispatchToProps)(Register);
