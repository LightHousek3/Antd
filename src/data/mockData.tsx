// Mock data cho admin template
import React from 'react';
import {
    UserOutlined,
    ShoppingOutlined,
    ShoppingCartOutlined
} from '@ant-design/icons';

export const dashboardStats = [
    {
        title: 'Tổng Users',
        value: 1234,
        prefix: <UserOutlined />,
        suffix: 'users',
        color: '#1890ff',
        trend: { value: 12, isPositive: true }
    },
    {
        title: 'Tổng Products',
        value: 567,
        prefix: <ShoppingOutlined />,
        suffix: 'products',
        color: '#52c41a',
        trend: { value: 8, isPositive: true }
    },
    {
        title: 'Doanh thu',
        value: 98765,
        prefix: '₫',
        suffix: 'VND',
        color: '#fa8c16',
        trend: { value: 15, isPositive: true }
    },
    {
        title: 'Đơn hàng',
        value: 432,
        prefix: <ShoppingCartOutlined />,
        suffix: 'orders',
        color: '#eb2f96',
        trend: { value: 3, isPositive: false }
    }
];

export const usersData = [
    {
        key: '1',
        id: 1,
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@example.com',
        phone: '0123456789',
        role: 'Admin',
        status: 'active',
        createdAt: '2024-01-15',
        avatar: 'https://xsgames.co/randomusers/avatar.php?g=pixel&key=1'
    },
    {
        key: '2',
        id: 2,
        name: 'Trần Thị B',
        email: 'tranthib@example.com',
        phone: '0987654321',
        role: 'User',
        status: 'active',
        createdAt: '2024-01-20',
        avatar: 'https://xsgames.co/randomusers/avatar.php?g=pixel&key=2'
    },
    {
        key: '3',
        id: 3,
        name: 'Lê Văn C',
        email: 'levanc@example.com',
        phone: '0456789123',
        role: 'Moderator',
        status: 'inactive',
        createdAt: '2024-02-01',
        avatar: 'https://xsgames.co/randomusers/avatar.php?g=pixel&key=3'
    },
    {
        key: '4',
        id: 4,
        name: 'Phạm Thị D',
        email: 'phamthid@example.com',
        phone: '0789123456',
        role: 'User',
        status: 'active',
        createdAt: '2024-02-10',
        avatar: 'https://xsgames.co/randomusers/avatar.php?g=pixel&key=4'
    },
    {
        key: '5',
        id: 5,
        name: 'Hoàng Văn E',
        email: 'hoangvane@example.com',
        phone: '0321654987',
        role: 'User',
        status: 'banned',
        createdAt: '2024-02-15',
        avatar: 'https://xsgames.co/randomusers/avatar.php?g=pixel&key=5'
    }
];

export const productsData = [
    {
        key: '1',
        id: 1,
        name: 'iPhone 15 Pro',
        category: 'Điện thoại',
        price: 29990000,
        stock: 45,
        status: 'active',
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200',
        description: 'iPhone 15 Pro với chip A17 Pro mạnh mẽ',
        createdAt: '2024-01-10'
    },
    {
        key: '2',
        id: 2,
        name: 'Samsung Galaxy S24',
        category: 'Điện thoại',
        price: 24990000,
        stock: 32,
        status: 'active',
        image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=200',
        description: 'Samsung Galaxy S24 với AI tích hợp',
        createdAt: '2024-01-15'
    },
    {
        key: '3',
        id: 3,
        name: 'MacBook Air M3',
        category: 'Laptop',
        price: 34990000,
        stock: 18,
        status: 'active',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200',
        description: 'MacBook Air với chip M3 siêu mạnh',
        createdAt: '2024-01-20'
    },
    {
        key: '4',
        id: 4,
        name: 'Dell XPS 13',
        category: 'Laptop',
        price: 28990000,
        stock: 0,
        status: 'out_of_stock',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200',
        description: 'Dell XPS 13 thiết kế cao cấp',
        createdAt: '2024-01-25'
    },
    {
        key: '5',
        id: 5,
        name: 'iPad Pro 12.9"',
        category: 'Tablet',
        price: 31990000,
        stock: 25,
        status: 'active',
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200',
        description: 'iPad Pro với màn hình Liquid Retina XDR',
        createdAt: '2024-02-01'
    }
];

export const chartData = {
    salesData: [
        { month: 'Jan', sales: 4000, orders: 240 },
        { month: 'Feb', sales: 3000, orders: 198 },
        { month: 'Mar', sales: 5000, orders: 280 },
        { month: 'Apr', sales: 4500, orders: 260 },
        { month: 'May', sales: 6000, orders: 320 },
        { month: 'Jun', sales: 5500, orders: 300 },
    ],
    userGrowth: [
        { month: 'Jan', users: 1000 },
        { month: 'Feb', users: 1200 },
        { month: 'Mar', users: 1100 },
        { month: 'Apr', users: 1400 },
        { month: 'May', users: 1600 },
        { month: 'Jun', users: 1800 },
    ]
};

export const recentActivities = [
    {
        id: 1,
        type: 'user_register',
        message: 'Người dùng mới Nguyễn Văn F đã đăng ký',
        time: '2 phút trước',
        avatar: 'https://xsgames.co/randomusers/avatar.php?g=pixel&key=6'
    },
    {
        id: 2,
        type: 'order_created',
        message: 'Đơn hàng #1234 đã được tạo',
        time: '15 phút trước',
        avatar: null
    },
    {
        id: 3,
        type: 'product_updated',
        message: 'Sản phẩm iPhone 15 Pro đã được cập nhật',
        time: '1 giờ trước',
        avatar: null
    },
    {
        id: 4,
        type: 'user_login',
        message: 'Admin đã đăng nhập vào hệ thống',
        time: '2 giờ trước',
        avatar: 'https://xsgames.co/randomusers/avatar.php?g=pixel&key=7'
    }
];

