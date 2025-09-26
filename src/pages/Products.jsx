import React, { useState } from 'react';
import {
    Table,
    Card,
    Image,
    Tag,
    Button,
    Space,
    Input,
    Modal,
    Form,
    Select,
    InputNumber,
    Typography,
    Popconfirm,
    message,
    Upload
} from 'antd';
import {
    EditOutlined,
    DeleteOutlined,
    PlusOutlined,
    SearchOutlined,
    UploadOutlined
} from '@ant-design/icons';
import { productsData } from '../data/mockData';

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;
const { TextArea } = Input;

const Products = () => {
    const [data, setData] = useState(productsData);
    const [filteredData, setFilteredData] = useState(productsData);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [form] = Form.useForm();

    const handleSearch = (value) => {
        const filtered = data.filter(product =>
            product.name.toLowerCase().includes(value.toLowerCase()) ||
            product.category.toLowerCase().includes(value.toLowerCase()) ||
            product.description.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredData(filtered);
    };

    const handleStatusFilter = (status) => {
        if (status === 'all') {
            setFilteredData(data);
        } else {
            const filtered = data.filter(product => product.status === status);
            setFilteredData(filtered);
        }
    };

    const handleCategoryFilter = (category) => {
        if (category === 'all') {
            setFilteredData(data);
        } else {
            const filtered = data.filter(product => product.category === category);
            setFilteredData(filtered);
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        form.setFieldsValue(product);
        setIsModalVisible(true);
    };

    const handleDelete = (productId) => {
        const newData = data.filter(product => product.id !== productId);
        setData(newData);
        setFilteredData(newData);
        message.success('Xóa sản phẩm thành công');
    };

    const handleAdd = () => {
        setEditingProduct(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const handleModalOk = () => {
        form.validateFields().then(values => {
            if (editingProduct) {
                // Update product
                const newData = data.map(product =>
                    product.id === editingProduct.id ? { ...product, ...values } : product
                );
                setData(newData);
                setFilteredData(newData);
                message.success('Cập nhật sản phẩm thành công');
            } else {
                // Add new product
                const newProduct = {
                    ...values,
                    key: String(data.length + 1),
                    id: data.length + 1,
                    createdAt: new Date().toISOString().split('T')[0],
                    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200'
                };
                const newData = [...data, newProduct];
                setData(newData);
                setFilteredData(newData);
                message.success('Thêm sản phẩm thành công');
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
            case 'out_of_stock':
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
            case 'out_of_stock':
                return 'Hết hàng';
            default:
                return status;
        }
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    const columns = [
        {
            title: 'Hình ảnh',
            dataIndex: 'image',
            key: 'image',
            width: 100,
            render: (image, record) => (
                <Image
                    src={image}
                    alt={record.name}
                    width={60}
                    height={60}
                    style={{ objectFit: 'cover', borderRadius: 4 }}
                />
            ),
        },
        {
            title: 'Tên sản phẩm',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
            render: (name, record) => (
                <div>
                    <div style={{ fontWeight: 'bold' }}>{name}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                        {record.description.substring(0, 50)}...
                    </div>
                </div>
            ),
        },
        {
            title: 'Danh mục',
            dataIndex: 'category',
            key: 'category',
            filters: [
                { text: 'Điện thoại', value: 'Điện thoại' },
                { text: 'Laptop', value: 'Laptop' },
                { text: 'Tablet', value: 'Tablet' },
            ],
            onFilter: (value, record) => record.category === value,
            render: (category) => (
                <Tag color="blue">{category}</Tag>
            ),
        },
        {
            title: 'Giá',
            dataIndex: 'price',
            key: 'price',
            sorter: (a, b) => a.price - b.price,
            render: (price) => (
                <span style={{ fontWeight: 'bold', color: '#f56a00' }}>
                    {formatPrice(price)}
                </span>
            ),
        },
        {
            title: 'Tồn kho',
            dataIndex: 'stock',
            key: 'stock',
            sorter: (a, b) => a.stock - b.stock,
            render: (stock) => (
                <Tag color={stock > 20 ? 'green' : stock > 0 ? 'orange' : 'red'}>
                    {stock} sản phẩm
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
                { text: 'Hết hàng', value: 'out_of_stock' },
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
                        title="Bạn có chắc chắn muốn xóa sản phẩm này?"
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
                    Quản lý Products
                </Title>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={handleAdd}
                >
                    Thêm sản phẩm
                </Button>
            </div>

            <Card>
                <div style={{ marginBottom: 16 }}>
                    <Space size="middle" wrap>
                        <Search
                            placeholder="Tìm kiếm theo tên, danh mục, mô tả..."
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
                            <Option value="all">Tất cả trạng thái</Option>
                            <Option value="active">Hoạt động</Option>
                            <Option value="inactive">Không hoạt động</Option>
                            <Option value="out_of_stock">Hết hàng</Option>
                        </Select>
                        <Select
                            defaultValue="all"
                            style={{ width: 150 }}
                            onChange={handleCategoryFilter}
                        >
                            <Option value="all">Tất cả danh mục</Option>
                            <Option value="Điện thoại">Điện thoại</Option>
                            <Option value="Laptop">Laptop</Option>
                            <Option value="Tablet">Tablet</Option>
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
                    scroll={{ x: 1000 }}
                />
            </Card>

            <Modal
                title={editingProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
                open={isModalVisible}
                onOk={handleModalOk}
                onCancel={() => setIsModalVisible(false)}
                okText={editingProduct ? 'Cập nhật' : 'Thêm'}
                cancelText="Hủy"
                width={600}
            >
                <Form
                    form={form}
                    layout="vertical"
                    name="productForm"
                >
                    <Form.Item
                        name="name"
                        label="Tên sản phẩm"
                        rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm!' }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="category"
                        label="Danh mục"
                        rules={[{ required: true, message: 'Vui lòng chọn danh mục!' }]}
                    >
                        <Select>
                            <Option value="Điện thoại">Điện thoại</Option>
                            <Option value="Laptop">Laptop</Option>
                            <Option value="Tablet">Tablet</Option>
                            <Option value="Phụ kiện">Phụ kiện</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="price"
                        label="Giá (VND)"
                        rules={[{ required: true, message: 'Vui lòng nhập giá!' }]}
                    >
                        <InputNumber
                            style={{ width: '100%' }}
                            min={0}
                            formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                            parser={value => value.replace(/\$\s?|(,*)/g, '')}
                        />
                    </Form.Item>

                    <Form.Item
                        name="stock"
                        label="Số lượng tồn kho"
                        rules={[{ required: true, message: 'Vui lòng nhập số lượng!' }]}
                    >
                        <InputNumber style={{ width: '100%' }} min={0} />
                    </Form.Item>

                    <Form.Item
                        name="status"
                        label="Trạng thái"
                        rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
                    >
                        <Select>
                            <Option value="active">Hoạt động</Option>
                            <Option value="inactive">Không hoạt động</Option>
                            <Option value="out_of_stock">Hết hàng</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="description"
                        label="Mô tả"
                        rules={[{ required: true, message: 'Vui lòng nhập mô tả!' }]}
                    >
                        <TextArea rows={4} />
                    </Form.Item>

                    <Form.Item
                        name="image"
                        label="Hình ảnh"
                    >
                        <Upload
                            name="image"
                            listType="picture-card"
                            showUploadList={false}
                            beforeUpload={() => false}
                        >
                            <div>
                                <UploadOutlined />
                                <div style={{ marginTop: 8 }}>Upload</div>
                            </div>
                        </Upload>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default Products;
