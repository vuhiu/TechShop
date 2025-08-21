import React, { useState, useEffect } from "react";
import {
  Button,
  Form,
  Input,
  InputNumber,
  Select,
  Card,
  Typography,
  Row,
  Col,
  Space,
  Divider,
  message,
} from "antd";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { SaveOutlined, ArrowLeftOutlined, EditOutlined } from "@ant-design/icons";

const { Option } = Select;
const { Title, Text } = Typography;

function UpdateProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form] = Form.useForm();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);

  // Lấy danh sách categories
  useEffect(() => {
    axios
      .get("http://localhost:3000/category")
      .then((res) => {
        setCategories(res.data);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
        message.error("Không thể tải danh sách danh mục");
      });
  }, []);

  // Lấy thông tin sản phẩm cần cập nhật
  useEffect(() => {
    if (id) {
      setLoading(true);
      axios
        .get(`http://localhost:3000/products/${id}`)
        .then((res) => {
          setProduct(res.data);
          // Đổ dữ liệu vào form
          form.setFieldsValue({
            name: res.data.name,
            image: res.data.image,
            price: res.data.price,
            categoryId: res.data.categoryId || res.data.category,
            description: res.data.description,
          });
        })
        .catch((error) => {
          console.error("Error fetching product:", error);
          message.error("Không thể tải thông tin sản phẩm");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id, form]);

  // Xử lý cập nhật sản phẩm
  const handleUpdate = async (values) => {
    setLoading(true);
    try {
      const updateData = {
        ...values,
        price: Number(values.price),
        categoryId: values.categoryId,
      };

      await axios.put(`http://localhost:3000/products/${id}`, updateData);
      message.success("Cập nhật sản phẩm thành công!");
      navigate("/admin/list");
    } catch (error) {
      console.error("Error updating product:", error);
      message.error("Cập nhật sản phẩm thất bại!");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !product) {
    return (
      <div
        style={{
          padding: "24px",
          background: "#f5f5f5",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "18px", color: "#666" }}>Đang tải...</div>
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
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: "800px",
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
            Cập Nhật Sản Phẩm
          </Title>
          <Text type="secondary" style={{ fontSize: "16px" }}>
            Chỉnh sửa thông tin sản phẩm trong hệ thống
          </Text>
        </div>

        <Form
          form={form}
          name="update"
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
                    Tên sản phẩm
                  </Text>
                }
                name="name"
                rules={[
                  { required: true, message: "Vui lòng nhập tên sản phẩm!" },
                  { min: 3, message: "Tên phải có ít nhất 3 ký tự" },
                ]}
              >
                <Input
                  placeholder="Nhập tên sản phẩm"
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
                    Danh mục
                  </Text>
                }
                name="categoryId"
                rules={[{ required: true, message: "Vui lòng chọn danh mục!" }]}
              >
                <Select
                  placeholder="Chọn danh mục"
                  showSearch
                  filterOption={(input, option) =>
                    option.children
                      .toLowerCase()
                      .indexOf(input.toLowerCase()) >= 0
                  }
                  style={{
                    borderRadius: "8px",
                    border: "1px solid #d9d9d9",
                  }}
                >
                  {categories.map((category) => (
                    <Option key={category.id} value={category.id}>
                      {category.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={24}>
            <Col xs={24} md={12}>
              <Form.Item
                label={
                  <Text strong style={{ fontSize: "14px", color: "#333" }}>
                    Giá sản phẩm
                  </Text>
                }
                name="price"
                rules={[
                  { required: true, message: "Vui lòng nhập giá!" },
                  { type: "number", min: 0, message: "Giá phải lớn hơn 0" },
                ]}
              >
                <InputNumber
                  style={{
                    width: "100%",
                    borderRadius: "8px",
                    border: "1px solid #d9d9d9",
                  }}
                  placeholder="Nhập giá sản phẩm"
                  formatter={(value) =>
                    `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  }
                  parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item
                label={
                  <Text strong style={{ fontSize: "14px", color: "#333" }}>
                    URL ảnh sản phẩm
                  </Text>
                }
                name="image"
                rules={[{ required: true, message: "Vui lòng nhập URL ảnh!" }]}
              >
                <Input
                  placeholder="https://example.com/image.jpg"
                  style={{
                    borderRadius: "8px",
                    border: "1px solid #d9d9d9",
                    padding: "12px 16px",
                    fontSize: "14px",
                  }}
                />
              </Form.Item>
            </Col>
          </Row>

         

          <Divider style={{ margin: "32px 0" }} />

          <div style={{ textAlign: "center" }}>
            <Space size="large">
              <Button
                type="default"
                size="large"
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate("/admin/list")}
                style={{
                  borderRadius: "8px",
                  height: "48px",
                  padding: "0 24px",
                  fontSize: "16px",
                  fontWeight: "500",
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
                  padding: "0 32px",
                  fontSize: "16px",
                  fontWeight: "500",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
                }}
              >
                Cập Nhật Sản Phẩm
              </Button>
            </Space>
          </div>
        </Form>
      </Card>
    </div>
  );
}

export default UpdateProduct;
