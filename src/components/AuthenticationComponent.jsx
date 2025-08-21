// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { connect } from 'react-redux';
// import { Navigate } from 'react-router-dom';
// import Dropdown from 'react-bootstrap/Dropdown';
// import { Api } from './../pages/api/Api';
// import LoginComponent from './LoginComponent'; // Import LoginComponent

// const Authentification = ({ user, removeUser }) => {
//     const [authUser, setAuthUser] = useState(user || '');
//     const [redirect, setRedirect] = useState('');

//     useEffect(() => {
//         const token = localStorage.getItem('token');
//         if (token) {
//             getAuth(token);
//         }
//     }, []);

//     useEffect(() => {
//         if (user.name !== authUser.name) {
//             setAuthUser(user);
//         }
//     }, [user]);

//     const getAuth = (token) => {
//         axios.get(`${Api}/auth`, {
//             headers: { Authorization: `Bearer ${token}` },
//         })
//             .then((result) => {
//                 setAuthUser(result.data.user);
//                 console.log(result.data.user)

//             })
//             .catch((error) => {
//                 console.error(error);
//                 logout();
//             });
//     };
//     const logout = () => {
//         localStorage.removeItem('token');
//         localStorage.removeItem('userId');
//         localStorage.removeItem('role_id');

//         setAuthUser(''); // Xóa thông tin người dùng
//         removeUser(); // Xóa thông tin khỏi Redux
//         setRedirect('login'); // Chuyển hướng về trang đăng nhập
//     };

//     const handleClick = (e) => {
//         switch (e.target.id) {
//             case '0':
//                 window.location.href = '/dashboard';
//                 break;
//             case '1':
//                 setRedirect('my-account');
//                 break;
//             case '2':
//                 setRedirect('my-order');
//                 break;
//             case '3':
//                 logout();
//                 break;
//             default:
//                 break;
//         }
//     };

//     if (redirect) {
//         return <Navigate to={`/${redirect}`} />;
//     }

//     // Nếu người dùng không xác thực thì hiện LoginComponent
//     if (authUser === '' || authUser === 'guest') {
//         return <LoginComponent />;
//     }

//     return (
//         authUser !== 'guest' && localStorage.getItem('token') ? (
//             <Dropdown>
//                 <Dropdown.Toggle variant="toggle" id="dropdown-basic" className="header-auth-dropdown">
//                     <i className="flaticon-user"></i>
//                     <span>{authUser.name}</span>
//                 </Dropdown.Toggle>
//                 <Dropdown.Menu onClick={handleClick}>
//                     {authUser.role_id !== null && <Dropdown.Item id="0">Trang quản trị</Dropdown.Item>}
//                     <Dropdown.Item id="1">Tài khoản của tôi
//                     </Dropdown.Item>
//                     <Dropdown.Item id="2">Đơn hàng của tôi
//                     </Dropdown.Item>
//                     <Dropdown.Divider />
//                     <Dropdown.Item id="3">
//                         <i id="3" className="fa fa-sign-out" aria-hidden="true"></i>
//                         Đăng xuất
//                     </Dropdown.Item>
//                 </Dropdown.Menu>
//             </Dropdown>
//         ) : null
//     );
// };

// const mapStateToProps = (state) => ({
//     user: state.user_data,
// });

// const mapDispatchToProps = (dispatch) => ({
//     removeUser: () => dispatch({ type: 'USER', value: 'guest' }),
// });

// export default connect(mapStateToProps, mapDispatchToProps)(Authentification);
