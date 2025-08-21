import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { connect } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom'; // Import useNavigate
import Dropdown from 'react-bootstrap/Dropdown';
import { Api } from '../api/Api';

const Authentication = ({ user, removeUser }) => {
    const [authUser, setAuthUser] = useState(user || '');
    const [redirect, setRedirect] = useState('');
    const navigate = useNavigate(); // Initialize useNavigate

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            getAuth(token);
        } else {
            setAuthUser('guest');
        }
    }, []);

    useEffect(() => {
        if (user.name !== authUser.name) {
            setAuthUser(user);
        }
    }, [user]);

    const getAuth = (token) => {
        axios
            .get(`${Api}/auth`, {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((result) => {
                setAuthUser(result.data.user);
                console.log(result.data.user);
            })
            .catch((error) => {
                console.error(error);
                logout();
            });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('role_id');
        setAuthUser('guest');
        removeUser();
        setRedirect('login');
    };

    const handleClick = (e) => {
        switch (e.target.id) {
            case '0':
                navigate('/dashboard'); // Use navigate instead of window.location
                break;
            case '1':
                navigate('/my-account'); // Programmatic navigation
                break;
            case '2':
                navigate('/MyOrder'); // Programmatic navigation for My Orders
                break;
            case '3':
                logout();
                break;
            default:
                break;
        }
    };

    if (redirect) {
        return <Navigate to={`/${redirect}`} />;
    }

    if (authUser === '' || authUser === 'guest') {
        return (
            <Link to="/login">
                <span className="flaticon-user" />
            </Link>
        );
    }

    return (
        authUser !== 'guest' && localStorage.getItem('token') ? (
            <Dropdown>
                <Dropdown.Toggle variant="toggle" id="dropdown-basic" className="header-auth-dropdown">
                    <span className="flaticon-user" />
                    <span>{authUser.name}</span>
                </Dropdown.Toggle>
                <Dropdown.Menu onClick={handleClick}>
                    {authUser.role_id && <Dropdown.Item id="0">Trang quản trị</Dropdown.Item>}
                    <Dropdown.Item id="1">Tài khoản của tôi</Dropdown.Item>
                    <Dropdown.Item id="2">Đơn hàng của tôi</Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item id="3">
                        <i id="3" className="fa fa-sign-out" aria-hidden="true"></i>
                        Đăng xuất
                    </Dropdown.Item>
                </Dropdown.Menu>
            </Dropdown>
        ) : null
    );
};

const mapStateToProps = (state) => ({
    user: state.user_data,
});

const mapDispatchToProps = (dispatch) => ({
    removeUser: () => dispatch({ type: 'USER', value: 'guest' }),
});

export default connect(mapStateToProps, mapDispatchToProps)(Authentication);