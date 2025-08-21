import React, { useState, useEffect } from "react";
import {
  Table,
  Image,
  Button,
  Popconfirm,
  Card,
  Typography,
  Space,
  Tag,
  Row,
  Col,
  message,
} from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  EyeOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

function ListProductAdmin() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const getList = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("http://localhost:3000/products");
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
      message.error("Không thể tải danh sách sản phẩm");
    } finally {
      setLoading(false);
    }
  };

  // Lấy danh sách categories
  useEffect(() => {
    axios
      .get("http://localhost:3000/category")
      .then(res => {
        setCategories(res.data);
      })
      .catch(error => {
        console.error("Error fetching categories:", error);
      });
  }, []);

  const handleDelete = async id => {
    try {
      await axios.delete(`http://localhost:3000/products/${id}`);
      message.success("Xóa sản phẩm thành công!");
      getList();
    } catch (error) {
      console.error("Error deleting product:", error);
      message.error("Xóa sản phẩm thất bại!");
    }
  };

  useEffect(() => {
    getList();
  }, []);

  // Hàm lấy tên category từ categoryId
  const getCategoryName = categoryId => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : "Unknown";
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
      render: id => (
        <Tag color="blue" style={{ fontWeight: "bold" }}>
          #{id}
        </Tag>
      ),
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      width: 120,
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
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: name => (
        <Text strong style={{ fontSize: "14px" }}>
          {name}
        </Text>
      ),
    },
    {
      title: "Category",
      dataIndex: "categoryId",
      key: "categoryId",
      render: categoryId => (
        <Tag color="purple" style={{ fontSize: "12px" }}>
          {getCategoryName(categoryId)}
        </Tag>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      width: 120,
      render: price => (
        <Tag color="green" style={{ fontSize: "14px", fontWeight: "bold" }}>
          ${price}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 200,
      render: (_, record) => (
        <Space size="small">
          <Button
            type="default"
            icon={<EditOutlined />}
            size="small"
            style={{ borderRadius: "6px" }}
            onClick={() => navigate(`/admin/products/${record.id}/edit`)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete Product"
            description="Are you sure you want to delete this product?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
            placement="topRight"
          >
            <Button
              danger
              icon={<DeleteOutlined />}
              size="small"
              style={{ borderRadius: "6px" }}
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div
      style={{
        padding: "24px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        minHeight: "100vh",
      }}
    >
      <Card
        style={{
          borderRadius: "16px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          border: "none",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Row
          justify="space-between"
          align="middle"
          style={{ marginBottom: "24px" }}
        >
          <Col>
            <Title level={2} style={{ margin: 0, color: "#1890ff" }}>
              Danh Sách Sản Phẩm
            </Title>
            <Text type="secondary" style={{ fontSize: "16px" }}>
              Quản lý tất cả sản phẩm trong hệ thống
            </Text>
          </Col>
          <Col>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              size="large"
              onClick={() => navigate("/admin/add")}
              style={{
                borderRadius: "8px",
                height: "40px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                border: "none",
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
              }}
            >
              Thêm Sản Phẩm
            </Button>
          </Col>
        </Row>

        <Card
          style={{
            borderRadius: "8px",
            border: "1px solid #f0f0f0",
            background: "#fff",
          }}
        >
          <Table
            dataSource={products?.map(item => ({ ...item, key: item.id }))}
            columns={columns}
            loading={loading}
            pagination={{
              
            }}
            scroll={{ x: 800 }}
            style={{
              borderRadius: "8px",
            }}
          />
        </Card>
      </Card>
    </div>
  );
}

export default ListProductAdmin;
