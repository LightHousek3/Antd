import React, { useState } from 'react';
import {
    Table,
    Card,
    Avatar,
    Tag,
    Button,
    Space,
    Input,
    Modal,
    Form,
    Select,
    Typography,
    Popconfirm,
    message
} from 'antd';
import {
    UserOutlined,
    EditOutlined,
    DeleteOutlined,
    PlusOutlined,
    SearchOutlined
} from '@ant-design/icons';
import { usersData } from '../data/mockData';

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;

const Users = () => {
    const [data, setData] = useState(usersData);
    const [filteredData, setFilteredData] = useState(usersData);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [form] = Form.useForm();

    const handleSearch = (value) => {
        const filtered = data.filter(user =>
            user.name.toLowerCase().includes(value.toLowerCase()) ||
            user.email.toLowerCase().includes(value.toLowerCase()) ||
            user.phone.includes(value)
        );
        setFilteredData(filtered);
    };

    const handleStatusFilter = (status) => {
        if (status === 'all') {
            setFilteredData(data);
        } else {
            const filtered = data.filter(user => user.status === status);
            setFilteredData(filtered);
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        form.setFieldsValue(user);
        setIsModalVisible(true);
    };

    const handleDelete = (userId) => {
        const newData = data.filter(user => user.id !== userId);
        setData(newData);
        setFilteredData(newData);
        message.success('Xóa user thành công');
    };

    const handleAdd = () => {
        setEditingUser(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const handleModalOk = () => {
        form.validateFields().then(values => {
            if (editingUser) {
                // Update user
                const newData = data.map(user =>
                    user.id === editingUser.id ? { ...user, ...values } : user
                );
                setData(newData);
                setFilteredData(newData);
                message.success('Cập nhật user thành công');
            } else {
                // Add new user
                const newUser = {
                    ...values,
                    key: String(data.length + 1),
                    id: data.length + 1,
                    createdAt: new Date().toISOString().split('T')[0],
                    avatar: `https://xsgames.co/randomusers/avatar.php?g=pixel&key=${data.length + 1}`
                };
                const newData = [...data, newUser];
                setData(newData);
                setFilteredData(newData);
                message.success('Thêm user thành công');
            }
            setIsModalVisible(false);
            form.resetFields();
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
                return 'green';
            case 'inactive':
                return 'orange';
            case 'banned':
                return 'red';
            default:
                return 'default';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'active':
                return 'Hoạt động';
            case 'inactive':
                return 'Không hoạt động';
            case 'banned':
                return 'Bị cấm';
            default:
                return status;
        }
    };

    const columns = [
        {
            title: 'Avatar',
            dataIndex: 'avatar',
            key: 'avatar',
            width: 80,
            render: (avatar, record) => (
                <Avatar
                    src={avatar}
                    icon={<UserOutlined />}
                    alt={record.name}
                />
            ),
        },
        {
            title: 'Tên',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Số điện thoại',
            dataIndex: 'phone',
            key: 'phone',
        },
        {
            title: 'Vai trò',
            dataIndex: 'role',
            key: 'role',
            filters: [
                { text: 'Admin', value: 'Admin' },
                { text: 'User', value: 'User' },
                { text: 'Moderator', value: 'Moderator' },
            ],
            onFilter: (value, record) => record.role === value,
            render: (role) => (
                <Tag color={role === 'Admin' ? 'red' : role === 'Moderator' ? 'orange' : 'blue'}>
                    {role}
                </Tag>
            ),
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            filters: [
                { text: 'Hoạt động', value: 'active' },
                { text: 'Không hoạt động', value: 'inactive' },
                { text: 'Bị cấm', value: 'banned' },
            ],
            onFilter: (value, record) => record.status === value,
            render: (status) => (
                <Tag color={getStatusColor(status)}>
                    {getStatusText(status)}
                </Tag>
            ),
        },
        {
            title: 'Ngày tạo',
            dataIndex: 'createdAt',
            key: 'createdAt',
            sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
        },
        {
            title: 'Thao tác',
            key: 'action',
            width: 120,
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record)}
                    />
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xóa user này?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Có"
                        cancelText="Không"
                    >
                        <Button
                            type="primary"
                            danger
                            size="small"
                            icon={<DeleteOutlined />}
                        />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <Title level={2} style={{ margin: 0 }}>
                    Quản lý Users
                </Title>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={handleAdd}
                >
                    Thêm User
                </Button>
            </div>

            <Card>
                <div style={{ marginBottom: 16 }}>
                    <Space size="middle">
                        <Search
                            placeholder="Tìm kiếm theo tên, email, số điện thoại..."
                            allowClear
                            enterButton={<SearchOutlined />}
                            size="middle"
                            onSearch={handleSearch}
                            style={{ width: 300 }}
                        />
                        <Select
                            defaultValue="all"
                            style={{ width: 150 }}
                            onChange={handleStatusFilter}
                        >
                            <Option value="all">Tất cả</Option>
                            <Option value="active">Hoạt động</Option>
                            <Option value="inactive">Không hoạt động</Option>
                            <Option value="banned">Bị cấm</Option>
                        </Select>
                    </Space>
                </div>

                <Table
                    columns={columns}
                    dataSource={filteredData}
                    pagination={{
                        total: filteredData.length,
                        pageSize: 10,
                        showSizeChanger: true,
                        showQuickJumper: true,
                        showTotal: (total, range) =>
                            `${range[0]}-${range[1]} của ${total} items`,
                    }}
                    scroll={{ x: 800 }}
                />
            </Card>

            <Modal
                title={editingUser ? 'Chỉnh sửa User' : 'Thêm User mới'}
                open={isModalVisible}
                onOk={handleModalOk}
                onCancel={() => setIsModalVisible(false)}
                okText={editingUser ? 'Cập nhật' : 'Thêm'}
                cancelText="Hủy"
            >
                <Form
                    form={form}
                    layout="vertical"
                    name="userForm"
                >
                    <Form.Item
                        name="name"
                        label="Tên"
                        rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}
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
                        rules={[{ required: true, message: 'Vui lòng nhập số điện thoại!' }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="role"
                        label="Vai trò"
                        rules={[{ required: true, message: 'Vui lòng chọn vai trò!' }]}
                    >
                        <Select>
                            <Option value="User">User</Option>
                            <Option value="Moderator">Moderator</Option>
                            <Option value="Admin">Admin</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="status"
                        label="Trạng thái"
                        rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
                    >
                        <Select>
                            <Option value="active">Hoạt động</Option>
                            <Option value="inactive">Không hoạt động</Option>
                            <Option value="banned">Bị cấm</Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default Users;
