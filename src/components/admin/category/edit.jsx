import React, { useState, useEffect } from "react";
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
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  SaveOutlined,
  ArrowLeftOutlined,
  EditOutlined,
} from "@ant-design/icons";

const { Option } = Select;
const { Title, Text } = Typography;
const { TextArea } = Input;

function EditCategory() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState(null);

  // Lấy thông tin category cần chỉnh sửa
  useEffect(() => {
    if (id) {
      setLoading(true);
      axios
        .get(`http://localhost:3000/category/${id}`)
        .then(res => {
          setCategory(res.data);
          form.setFieldsValue({
            name: res.data.name,
            description: res.data.description,
            status: res.data.status || "active",
          });
        })
        .catch(error => {
          console.error("Error fetching category:", error);
          message.error("Không thể tải thông tin danh mục!");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id, form]);

  // Xử lý cập nhật category
  const handleUpdate = async values => {
    setLoading(true);
    try {
      const updateData = {
        name: values.name,
        description: values.description,
        status: values.status,
      };

      await axios.put(`http://localhost:3000/category/${id}`, updateData);
      message.success("Cập nhật danh mục thành công!");
      navigate("/admin/categories");
    } catch (error) {
      console.error("Error updating category:", error);
      if (error.response?.status === 409) {
        message.error("Tên danh mục đã tồn tại!");
      } else {
        message.error("Cập nhật danh mục thất bại!");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading && !category) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "18px", color: "#fff" }}>Đang tải...</div>
        </div>
      </div>
    );
  }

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
              <EditOutlined style={{ marginRight: "8px" }} />
              Chỉnh Sửa Danh Mục
            </Title>
            <Text type="secondary" style={{ fontSize: "16px" }}>
              Cập nhật thông tin danh mục sản phẩm
            </Text>
          </div>

          <Form
            form={form}
            name="editCategory"
            layout="vertical"
            onFinish={handleUpdate}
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
                  Cập Nhật Danh Mục
                </Button>
              </Space>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}

export default EditCategory;

