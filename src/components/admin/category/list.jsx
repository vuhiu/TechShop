import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Popconfirm,
  Card,
  Typography,
  Space,
  Tag,
  Row,
  Col,
  message,
  Input,
  Tooltip,
  Image,
} from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  SearchOutlined,
  EyeOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;
const { Search } = Input;

function CategoryList() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");

  const getCategories = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:3000/category");
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      message.error("Không thể tải danh sách danh mục!");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async id => {
    try {
      await axios.delete(`http://localhost:3000/category/${id}`);
      message.success("Xóa danh mục thành công!");
      getCategories(); // Refresh danh sách
    } catch (error) {
      console.error("Error deleting category:", error);
      message.error("Xóa danh mục thất bại!");
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  // Lọc categories theo search text
  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
      render: id => (
        <Tag color="blue" style={{ fontSize: "12px" }}>
          #{id}
        </Tag>
      ),
    },
    {
      title: "Tên danh mục",
      dataIndex: "name",
      key: "name",
      render: name => (
        <Text strong style={{ fontSize: "14px" }}>
          {name}
        </Text>
      ),
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      width: 60,
      render: image => (
        <Image
          src={image}
          width={80}
          height={80}
          style={{
            borderRadius: "8px",
            objectFit: "cover",
          }}
          fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAADDCAYAAADQvc6UAAABRWlDQ1BJQ0MgUHJvZmlsZQAAKJFjYGASSSwoyGFhYGDIzSspCnJ3UoiIjFJgf8LAwSDCIMogwMCcmFxc4BgQ4ANUwgCjUcG3awyMIPqyLsis7PPOq3QdDFcvjV3jOD1boQVTPQrgSkktTgbSf4A4LbmgqISBgTEFyFYuLykAsTuAbJEioKOA7DkgdjqEvQHEToKwj4DVhAQ5A9k3gGyB5IxEoBmML4BsnSQk8XQkNtReEOBxcfXxUQg1Mjc0dyHgXNJBSWpFCYh2zi+oLMpMzyhRcASGUqqCZ16yno6CkYGRAQMDKMwhqj/fAIcloxgHQqxAjIHBEugw5sUIsSQpBobtQPdLciLEVJYzMPBHMDBsayhILEqEO4DxG0txmrERhM29nYGBddr//5/DGRjYNRkY/l7////39v///y4Dmn+LgeHANwDrkl1AuO+pmgAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAwqADAAQAAAABAAAAwwAAAAD9b/HnAAAHlklEQVR4Ae3dP3Ik1RnG4W+FgYxN"
        />
      ),
    },
    {
      title: "Mô tả",
      dataIndex: "description",
      key: "description",
      render: description => (
        <Text type="secondary" style={{ fontSize: "13px" }}>
          {description || "Không có mô tả"}
        </Text>
      ),
    },
    
    {
      title: "Thao tác",
      key: "actions",
      width: 200,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Chỉnh sửa">
            <Button
              type="text"
              icon={<EditOutlined />}
              size="small"
              onClick={() => navigate(`/admin/categories/${record.id}/edit`)}
              style={{ color: "#52c41a" }}
            />
          </Tooltip>
          <Tooltip title="Xóa">
            <Popconfirm
              title="Xác nhận xóa"
              description="Bạn có chắc chắn muốn xóa danh mục này?"
              onConfirm={() => handleDelete(record.id)}
              okText="Xóa"
              cancelText="Hủy"
              okType="danger"
            >
              <Button
                type="text"
                icon={<DeleteOutlined />}
                size="small"
                style={{ color: "#ff4d4f" }}
              />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: "24px", background: "#f5f5f5", minHeight: "100vh" }}>
      <Card
        style={{
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <Row
          justify="space-between"
          align="middle"
          style={{ marginBottom: "24px" }}
        >
          <Col>
            <Title level={2} style={{ margin: 0, color: "#1890ff" }}>
              Quản Lý Danh Mục
            </Title>
            <Text type="secondary" style={{ fontSize: "16px" }}>
              Quản lý tất cả danh mục sản phẩm trong hệ thống
            </Text>
          </Col>
          <Col>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              size="large"
              onClick={() => navigate("/admin/categories/add")}
              style={{
                borderRadius: "8px",
                height: "40px",
                fontWeight: "500",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                border: "none",
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
              }}
            >
              Thêm Danh Mục
            </Button>
          </Col>
        </Row>

        <Card
          style={{
            background: "#fff",
            borderRadius: "8px",
            border: "1px solid #f0f0f0",
          }}
        >
          <div style={{ marginBottom: "16px" }}>
            <Search
              placeholder="Tìm kiếm danh mục..."
              allowClear
              enterButton={<SearchOutlined />}
              size="large"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              style={{ maxWidth: "400px" }}
            />
          </div>

          <Table
            dataSource={filteredCategories?.map(item => ({
              ...item,
              key: item.id,
            }))}
            columns={columns}
            loading={loading}
            pagination={{
             
            }}
            scroll={{ x: 800 }}
            style={{ borderRadius: "8px" }}
          />
        </Card>
      </Card>
    </div>
  );
}

export default CategoryList;

