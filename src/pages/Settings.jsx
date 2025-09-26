import React, { useState } from 'react';
import {
    Card,
    Form,
    Input,
    Button,
    Switch,
    Select,
    Typography,
    Divider,
    Space,
    Row,
    Col,
    message,
    Upload,
    Avatar
} from 'antd';
import {
    UserOutlined,
    SettingOutlined,
    SecurityScanOutlined,
    NotificationOutlined,
    UploadOutlined,
    SaveOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const Settings = () => {
    const [loading, setLoading] = useState(false);
    const [profileForm] = Form.useForm();
    const [systemForm] = Form.useForm();
    const [securityForm] = Form.useForm();
    const [notificationForm] = Form.useForm();

    const handleProfileSave = (values) => {
        setLoading(true);
        setTimeout(() => {
            message.success('Cập nhật thông tin cá nhân thành công!');
            setLoading(false);
        }, 1000);
    };

    const handleSystemSave = (values) => {
        setLoading(true);
        setTimeout(() => {
            message.success('Cập nhật cài đặt hệ thống thành công!');
            setLoading(false);
        }, 1000);
    };

    const handleSecuritySave = (values) => {
        setLoading(true);
        setTimeout(() => {
            message.success('Cập nhật cài đặt bảo mật thành công!');
            setLoading(false);
        }, 1000);
    };

    const handleNotificationSave = (values) => {
        setLoading(true);
        setTimeout(() => {
            message.success('Cập nhật cài đặt thông báo thành công!');
            setLoading(false);
        }, 1000);
    };

    return (
        <div>
            <Title level={2} style={{ marginBottom: 24 }}>
                Cài đặt
            </Title>

            <Row gutter={[24, 24]}>
                {/* Profile Settings */}
                <Col xs={24} lg={12}>
                    <Card
                        title={
                            <Space>
                                <UserOutlined />
                                <span>Thông tin cá nhân</span>
                            </Space>
                        }
                    >
                        <Form
                            form={profileForm}
                            layout="vertical"
                            onFinish={handleProfileSave}
                            initialValues={{
                                name: 'Admin User',
                                email: 'admin@example.com',
                                phone: '0123456789',
                                address: 'Cà Mau, Việt Nam',
                                bio: 'Quản trị viên hệ thống'
                            }}
                        >
                            <div style={{ textAlign: 'center', marginBottom: 24 }}>
                                <Avatar size={80} icon={<UserOutlined />} />
                                <div style={{ marginTop: 8 }}>
                                    <Upload
                                        name="avatar"
                                        showUploadList={false}
                                        beforeUpload={() => false}
                                    >
                                        <Button size="small" icon={<UploadOutlined />}>
                                            Đổi avatar
                                        </Button>
                                    </Upload>
                                </div>
                            </div>

                            <Form.Item
                                name="name"
                                label="Họ và tên"
                                rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                name="email"
                                label="Email"
                                rules={[
                                    { required: true, message: 'Vui lòng nhập email!' },
                                    { type: 'email', message: 'Email không hợp lệ!' }
                                ]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                name="phone"
                                label="Số điện thoại"
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                name="address"
                                label="Địa chỉ"
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                name="bio"
                                label="Giới thiệu"
                            >
                                <TextArea rows={3} />
                            </Form.Item>

                            <Form.Item>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={loading}
                                    icon={<SaveOutlined />}
                                    block
                                >
                                    Lưu thay đổi
                                </Button>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>

                {/* System Settings */}
                <Col xs={24} lg={12}>
                    <Card
                        title={
                            <Space>
                                <SettingOutlined />
                                <span>Cài đặt hệ thống</span>
                            </Space>
                        }
                    >
                        <Form
                            form={systemForm}
                            layout="vertical"
                            onFinish={handleSystemSave}
                            initialValues={{
                                siteName: 'Admin Panel',
                                language: 'vi',
                                timezone: 'Asia/Ho_Chi_Minh',
                                theme: 'light',
                                autoBackup: true,
                                maintenanceMode: false
                            }}
                        >
                            <Form.Item
                                name="siteName"
                                label="Tên trang web"
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                name="language"
                                label="Ngôn ngữ"
                            >
                                <Select>
                                    <Option value="vi">Tiếng Việt</Option>
                                    <Option value="en">English</Option>
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="timezone"
                                label="Múi giờ"
                            >
                                <Select>
                                    <Option value="Asia/Ho_Chi_Minh">GMT+7 (Việt Nam)</Option>
                                    <Option value="UTC">UTC</Option>
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="theme"
                                label="Giao diện"
                            >
                                <Select>
                                    <Option value="light">Sáng</Option>
                                    <Option value="dark">Tối</Option>
                                    <Option value="auto">Tự động</Option>
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="maintenanceMode"
                                label="Chế độ bảo trì"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>

                            <Form.Item>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={loading}
                                    icon={<SaveOutlined />}
                                    block
                                >
                                    Lưu cài đặt
                                </Button>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>

                {/* Security Settings */}
                <Col xs={24} lg={12}>
                    <Card
                        title={
                            <Space>
                                <SecurityScanOutlined />
                                <span>Bảo mật</span>
                            </Space>
                        }
                    >
                        <Form
                            form={securityForm}
                            layout="vertical"
                            onFinish={handleSecuritySave}
                            initialValues={{
                                twoFactor: true,
                                sessionTimeout: '30',
                                passwordExpiry: '90',
                                loginAttempts: '5'
                            }}
                        >
                            <Form.Item
                                name="twoFactor"
                                label="Xác thực 2 yếu tố"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>

                            <Form.Item
                                name="sessionTimeout"
                                label="Thời gian hết hạn phiên (phút)"
                            >
                                <Select>
                                    <Option value="15">15 phút</Option>
                                    <Option value="30">30 phút</Option>
                                    <Option value="60">1 giờ</Option>
                                    <Option value="120">2 giờ</Option>
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="passwordExpiry"
                                label="Mật khẩu hết hạn sau (ngày)"
                            >
                                <Select>
                                    <Option value="30">30 ngày</Option>
                                    <Option value="60">60 ngày</Option>
                                    <Option value="90">90 ngày</Option>
                                    <Option value="never">Không bao giờ</Option>
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="loginAttempts"
                                label="Số lần đăng nhập sai tối đa"
                            >
                                <Select>
                                    <Option value="3">3 lần</Option>
                                    <Option value="5">5 lần</Option>
                                    <Option value="10">10 lần</Option>
                                </Select>
                            </Form.Item>

                            <Divider />

                            <Space direction="vertical" style={{ width: '100%' }}>
                                <Button type="default" block>
                                    Đổi mật khẩu
                                </Button>
                                <Button type="default" block>
                                    Xem nhật ký đăng nhập
                                </Button>
                            </Space>

                            <Form.Item style={{ marginTop: 16 }}>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={loading}
                                    icon={<SaveOutlined />}
                                    block
                                >
                                    Lưu cài đặt bảo mật
                                </Button>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>

                {/* Notification Settings */}
                <Col xs={24} lg={12}>
                    <Card
                        title={
                            <Space>
                                <NotificationOutlined />
                                <span>Thông báo</span>
                            </Space>
                        }
                    >
                        <Form
                            form={notificationForm}
                            layout="vertical"
                            onFinish={handleNotificationSave}
                            initialValues={{
                                emailNotifications: true,
                                pushNotifications: false,
                                smsNotifications: false,
                                newUserNotification: true,
                                newOrderNotification: true,
                                systemAlerts: true,
                                weeklyReport: true
                            }}
                        >
                            <div style={{ marginBottom: 16 }}>
                                <Text strong>Kênh thông báo</Text>
                            </div>

                            <Form.Item
                                name="emailNotifications"
                                label="Thông báo qua Email"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>

                            <Form.Item
                                name="smsNotifications"
                                label="Thông báo SMS"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>

                            <Divider />

                            <div style={{ marginBottom: 16 }}>
                                <Text strong>Loại thông báo</Text>
                            </div>

                            <Form.Item
                                name="newUserNotification"
                                label="Người dùng mới đăng ký"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>

                            <Form.Item
                                name="newOrderNotification"
                                label="Đơn hàng mới"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>

                            <Form.Item
                                name="systemAlerts"
                                label="Cảnh báo hệ thống"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>

                            <Form.Item>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={loading}
                                    icon={<SaveOutlined />}
                                    block
                                >
                                    Lưu cài đặt thông báo
                                </Button>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Settings;
