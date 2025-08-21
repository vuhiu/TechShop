import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  Row,
  Col,
  Space,
  Divider,
  message,
  Select,
} from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  SaveOutlined,
  ArrowLeftOutlined,
  FolderAddOutlined,
} from "@ant-design/icons";

const { Option } = Select;
const { Title, Text } = Typography;
const { TextArea } = Input;

function AddCategory() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async values => {
    setLoading(true);
    try {
      const categoryData = {
        name: values.name,
        description: values.description,
        status: values.status || "active",
      };

      await axios.post("http://localhost:3000/category", categoryData);
      message.success("Thêm danh mục thành công!");
      navigate("/admin/categories");
    } catch (error) {
      console.error("Error adding category:", error);
      if (error.response?.status === 409) {
        message.error("Tên danh mục đã tồn tại!");
      } else {
        message.error("Thêm danh mục thất bại! Vui lòng thử lại sau.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "24px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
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
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <Title
              level={2}
              style={{
                margin: 0,
                color: "#1890ff",
                fontWeight: "bold",
                fontSize: "28px",
              }}
            >
              <FolderAddOutlined style={{ marginRight: "8px" }} />
              Thêm Danh Mục Mới
            </Title>
            <Text type="secondary" style={{ fontSize: "16px" }}>
              Tạo danh mục sản phẩm mới trong hệ thống
            </Text>
          </div>

          <Form
            name="addCategory"
            layout="vertical"
            onFinish={handleSubmit}
            autoComplete="off"
            size="large"
          >
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item
                  label={
                    <Text strong style={{ fontSize: "14px", color: "#333" }}>
                      Tên danh mục
                    </Text>
                  }
                  name="name"
                  rules={[
                    { required: true, message: "Vui lòng nhập tên danh mục!" },
                    {
                      min: 2,
                      message: "Tên danh mục phải có ít nhất 2 ký tự!",
                    },
                    {
                      max: 50,
                      message: "Tên danh mục không được quá 50 ký tự!",
                    },
                  ]}
                >
                  <Input
                    placeholder="Nhập tên danh mục"
                    style={{
                      borderRadius: "8px",
                      border: "1px solid #d9d9d9",
                      padding: "12px 16px",
                      fontSize: "14px",
                    }}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label={
                    <Text strong style={{ fontSize: "14px", color: "#333" }}>
                      Trạng thái
                    </Text>
                  }
                  name="status"
                  initialValue="active"
                >
                  <Select
                    placeholder="Chọn trạng thái"
                    style={{
                      borderRadius: "8px",
                      fontSize: "14px",
                    }}
                  >
                    <Option value="active">Hoạt động</Option>
                    <Option value="inactive">Không hoạt động</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label={
                <Text strong style={{ fontSize: "14px", color: "#333" }}>
                  Mô tả
                </Text>
              }
              name="description"
              rules={[{ max: 200, message: "Mô tả không được quá 200 ký tự!" }]}
            >
              <TextArea
                placeholder="Nhập mô tả cho danh mục (tùy chọn)"
                rows={4}
                style={{
                  borderRadius: "8px",
                  border: "1px solid #d9d9d9",
                  padding: "12px 16px",
                  fontSize: "14px",
                  resize: "none",
                }}
              />
            </Form.Item>

            <Divider style={{ margin: "32px 0" }} />

            <div style={{ textAlign: "center" }}>
              <Space size="large">
                <Button
                  type="default"
                  size="large"
                  icon={<ArrowLeftOutlined />}
                  onClick={() => navigate("/admin/categories")}
                  style={{
                    borderRadius: "8px",
                    height: "48px",
                    fontSize: "16px",
                    fontWeight: "500",
                    border: "2px solid #d9d9d9",
                    color: "#666",
                  }}
                >
                  Quay Lại
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  icon={<SaveOutlined />}
                  size="large"
                  style={{
                    borderRadius: "8px",
                    height: "48px",
                    fontSize: "16px",
                    fontWeight: "500",
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    border: "none",
                    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
                  }}
                >
                  Thêm Danh Mục
                </Button>
              </Space>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}

export default AddCategory;

