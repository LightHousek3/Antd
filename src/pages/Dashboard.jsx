import React from 'react';
import { Row, Col, Card, Statistic, List, Avatar, Tag, Typography, Space } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, UserOutlined } from '@ant-design/icons';
import { dashboardStats, recentActivities } from '../data/mockData';

const { Title, Text } = Typography;

const Dashboard = () => {
    const getActivityIcon = (type) => {
        switch (type) {
            case 'user_register':
                return <UserOutlined style={{ color: '#52c41a' }} />;
            case 'order_created':
                return <span style={{ color: '#1890ff' }}>📦</span>;
            case 'product_updated':
                return <span style={{ color: '#fa8c16' }}>📱</span>;
            case 'user_login':
                return <UserOutlined style={{ color: '#722ed1' }} />;
            default:
                return <span>📋</span>;
        }
    };

    const getActivityColor = (type) => {
        switch (type) {
            case 'user_register':
                return 'success';
            case 'order_created':
                return 'processing';
            case 'product_updated':
                return 'warning';
            case 'user_login':
                return 'purple';
            default:
                return 'default';
        }
    };

    return (
        <div>
            <Title level={2} style={{ marginBottom: 24 }}>
                Dashboard
            </Title>

            {/* Statistics Cards */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                {dashboardStats.map((stat, index) => (
                    <Col xs={24} sm={12} md={6} key={index}>
                        <Card>
                            <Statistic
                                title={stat.title}
                                value={stat.value}
                                prefix={stat.prefix}
                                suffix={stat.suffix}
                                valueStyle={{ color: stat.color }}
                            />
                            <div style={{ marginTop: 8 }}>
                                <Space>
                                    {stat.trend.isPositive ? (
                                        <ArrowUpOutlined style={{ color: '#52c41a' }} />
                                    ) : (
                                        <ArrowDownOutlined style={{ color: '#ff4d4f' }} />
                                    )}
                                    <Text
                                        type={stat.trend.isPositive ? 'success' : 'danger'}
                                        style={{ fontSize: '12px' }}
                                    >
                                        {stat.trend.value}% so với tháng trước
                                    </Text>
                                </Space>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row gutter={[16, 16]}>
                {/* Recent Activities */}
                <Col xs={24} lg={12}>
                    <Card
                        title="Hoạt động gần đây"
                        style={{ height: '400px' }}
                        bodyStyle={{ padding: 0 }}
                    >
                        <List
                            itemLayout="horizontal"
                            dataSource={recentActivities}
                            style={{ padding: '16px' }}
                            renderItem={(item) => (
                                <List.Item>
                                    <List.Item.Meta
                                        avatar={
                                            item.avatar ? (
                                                <Avatar src={item.avatar} />
                                            ) : (
                                                <Avatar icon={getActivityIcon(item.type)} />
                                            )
                                        }
                                        title={
                                            <Space>
                                                <Text>{item.message}</Text>
                                                <Tag color={getActivityColor(item.type)} size="small">
                                                    {item.type.replace('_', ' ')}
                                                </Tag>
                                            </Space>
                                        }
                                        description={item.time}
                                    />
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>

                {/* Quick Stats */}
                <Col xs={24} lg={12}>
                    <Card title="Thống kê nhanh" style={{ height: '400px' }}>
                        <Row gutter={[16, 16]}>
                            <Col span={12}>
                                <Card size="small">
                                    <Statistic
                                        title="Users Online"
                                        value={89}
                                        suffix="/ 1,234"
                                        valueStyle={{ color: '#52c41a', fontSize: '18px' }}
                                    />
                                </Card>
                            </Col>
                            <Col span={12}>
                                <Card size="small">
                                    <Statistic
                                        title="Pending Orders"
                                        value={23}
                                        valueStyle={{ color: '#fa8c16', fontSize: '18px' }}
                                    />
                                </Card>
                            </Col>
                            <Col span={12}>
                                <Card size="small">
                                    <Statistic
                                        title="Low Stock Items"
                                        value={5}
                                        valueStyle={{ color: '#ff4d4f', fontSize: '18px' }}
                                    />
                                </Card>
                            </Col>
                            <Col span={12}>
                                <Card size="small">
                                    <Statistic
                                        title="Revenue Today"
                                        value={12500000}
                                        prefix="₫"
                                        valueStyle={{ color: '#1890ff', fontSize: '18px' }}
                                    />
                                </Card>
                            </Col>
                        </Row>

                        <div style={{ marginTop: 24 }}>
                            <Title level={5}>Hiệu suất hệ thống</Title>
                            <Space direction="vertical" style={{ width: '100%' }}>
                                <div>
                                    <Text>CPU Usage: </Text>
                                    <Tag color="green">45%</Tag>
                                </div>
                                <div>
                                    <Text>Memory Usage: </Text>
                                    <Tag color="orange">67%</Tag>
                                </div>
                                <div>
                                    <Text>Storage: </Text>
                                    <Tag color="blue">23%</Tag>
                                </div>
                            </Space>
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
