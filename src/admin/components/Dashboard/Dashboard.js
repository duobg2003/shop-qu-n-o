import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Api } from '../../../pages/api/Api';
import Chart from 'chart.js/auto';

const DashboardList = () => {
    const [stats, setStats] = useState({
        categories: 0,
        orders: 0,
        products: 0,
        users: 0,
        orderTrends: [],
    });

    // Fetch statistics from API
    const fetchStats = async () => {
        try {
            const categoriesRes = await axios.get(`${Api}/admin/dashboard/categories`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });

            const ordersRes = await axios.get(`${Api}/admin/dashboard/orders`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });

            const productsRes = await axios.get(`${Api}/admin/dashboard/products`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });

            const usersRes = await axios.get(`${Api}/admin/dashboard/users`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });

            const orderTrendsRes = await axios.get(`${Api}/admin/dashboard/order-trends`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });

            setStats({
                categories: categoriesRes.data.length,
                orders: ordersRes.data.length,
                products: productsRes.data.length,
                users: usersRes.data.length,
                orderTrends: orderTrendsRes.data,
            });
        } catch (error) {

        }
    };


    // Initialize Chart.js
    useEffect(() => {
        fetchStats();

        const ctx = document.getElementById('orderChart')?.getContext('2d');
        if (ctx) {
            const chart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: stats.orderTrends.map(trend => trend.date),
                    datasets: [{
                        label: 'Số lượng đơn hàng',
                        data: stats.orderTrends.map(trend => trend.count),
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.2)',
                        fill: true,
                        tension: 0.3,
                    }],
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: { display: true, text: 'Số đơn hàng' },
                        },
                        x: {
                            title: { display: true, text: 'Ngày' },
                        },
                    },
                },
            });

            return () => chart.destroy(); // Cleanup chart on unmount
        }
    }, [stats.orderTrends]);

    return (
        <div className="container mx-auto p-6">
            <h2 className="text-2xl font-bold mb-6 text-center">Thống kê quản trị</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="bg-blue-100 p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-lg font-semibold">Danh mục</h3>
                    <p className="text-3xl font-bold">{stats.categories}</p>
                </div>
                <div className="bg-green-100 p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-lg font-semibold">Đơn hàng</h3>
                    <p className="text-3xl font-bold">{stats.orders}</p>
                </div>
                <div className="bg-yellow-100 p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-lg font-semibold">Sản phẩm</h3>
                    <p className="text-3xl font-bold">{stats.products}</p>
                </div>
                <div className="bg-red-100 p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-lg font-semibold">Người dùng</h3>
                    <p className="text-3xl font-bold">{stats.users}</p>
                </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Xu hướng đơn hàng</h3>
                <canvas id="orderChart"></canvas>
            </div>
        </div>
    );
};

export default DashboardList;
