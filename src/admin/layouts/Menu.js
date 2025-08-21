import React from 'react'
import { Link } from 'react-router-dom';

export default function Menu() {
    return (
        <aside className="main-sidebar sidebar-dark-primary elevation-4">
            {/* Brand Logo */}
            {/* <a href="/dashboard" className="brand-link">
                <img src="assets/img/logo/logo.png" alt="AdminLTE Logo" className="brand-image img-circle elevation-3" style={{ opacity: '.8' }} />
                <span className="brand-text font-weight-light">DreamPhone</span>
            </a> */}
            <div className="logo">
                <Link to="/dashboard"><img src="assets/img/logo/logo.png" alt="Logo" /></Link>
            </div>
            {/* Sidebar */}
            <div className="sidebar os-host os-theme-light os-host-resize-disabled os-host-scrollbar-horizontal-hidden os-host-transition os-host-scrollbar-vertical-hidden">
                <div className="os-resize-observer-host observed"><div className="os-resize-observer" style={{ left: 0, right: 'auto' }} /></div>
                <div className="os-size-auto-observer observed" style={{ height: 'calc(100% + 1px)', float: 'left' }}><div className="os-resize-observer" /></div>
                <div className="os-padding">
                    <div className="os-viewport os-viewport-native-scrollbars-invisible" style={{}}>
                        <div className="os-content" style={{ padding: '0px 8px', height: '100%', width: '100%' }}>
                            {/* Sidebar user (optional) */}
                            {/* SidebarSearch Form */}
                            {/* Sidebar Menu */}
                            <nav className="mt-2">
                                <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
                                    {/* Add icons to the links using the .nav-icon class
             with font-awesome or any other icon font library */}
                                    <li className="nav-item menu-is-opening menu-open">
                                        <a href="/dashboard" className="nav-link">
                                            <i className="nav-icon fa fa-table" />
                                            <p>
                                                Quản lý
                                                <i className="fa fa-angle-left right" />
                                            </p>
                                        </a>
                                        <ul className="nav nav-treeview" style={{ display: 'block' }}>
                                            <li className="nav-item">
                                                <Link to='/dashboard/product' className="nav-link">
                                                    <i className="fa fa-circle nav-icon" />
                                                    <p>Sản phẩm</p>
                                                </Link>
                                            </li>
                                            <li className="nav-item">
                                                <Link to='/dashboard/category' className="nav-link">
                                                    <i className="fa fa-circle nav-icon" />
                                                    <p>Danh mục</p>
                                                </Link>
                                            </li>
                                            <li className="nav-item">
                                                <Link to='/dashboard/orders' className="nav-link">
                                                    <i className="fa fa-circle nav-icon" />
                                                    <p>Đơn hàng</p>
                                                </Link>
                                            </li>
                                            <li className="nav-item">
                                                <Link to='/dashboard/users' className="nav-link">
                                                    <i className="fa fa-circle nav-icon" />
                                                    <p>Khách hàng</p>
                                                </Link>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                            </nav>
                            {/* /.sidebar-menu */}
                        </div></div></div><div className="os-scrollbar os-scrollbar-horizontal os-scrollbar-unusable os-scrollbar-auto-hidden"><div className="os-scrollbar-track"><div className="os-scrollbar-handle" style={{ width: '100%', transform: 'translate(0px, 0px)' }} /></div></div><div className="os-scrollbar os-scrollbar-vertical os-scrollbar-unusable os-scrollbar-auto-hidden"><div className="os-scrollbar-track"><div className="os-scrollbar-handle" style={{ height: '100%', transform: 'translate(0px, 0px)' }} /></div></div><div className="os-scrollbar-corner" /></div>
            {/* /.sidebar */}
        </aside>


    )
}
