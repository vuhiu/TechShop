import React, { useEffect, useState } from "react";
import {
  Row,
  Col,
  Rate,
  Typography,
  Button,
  InputNumber,
  Space,
  Tag,
  Divider,
  Spin,
  Alert,
} from "antd";
import {
  HeartOutlined,
  TruckOutlined,
  ReloadOutlined,
  MinusOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useParams } from "react-router";
import axios from "axios";

const { Title, Text, Paragraph } = Typography;

function DetailProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedColor, setSelectedColor] = useState("blue");
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(2);

  const colors = [
    { name: "Blue", value: "blue", color: "#1890ff" },
    { name: "Red", value: "red", color: "#ff4d4f" },
  ];

  const sizes = ["XS", "S", "M", "L", "XL"];

  useEffect(() => {
    setLoading(true);
    setError(null);

    axios
      .get(`http://localhost:3000/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setError("Không thể tải thông tin sản phẩm");
        setLoading(false);
      });
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "100px 24px" }}>
        <Spin size="large" />
        <div style={{ marginTop: 16 }}>Đang tải thông tin sản phẩm...</div>
      </div>
    );
  }

  // Error state
  if (error || !product) {
    return (
      <div style={{ padding: "100px 24px" }}>
        <Alert
          message="Lỗi"
          description={error || "Không tìm thấy sản phẩm"}
          type="error"
          showIcon
        />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
      <Row gutter={48}>
        {/* Ảnh sản phẩm bên trái */}
        <Col xs={24} lg={12}>
          <div
            style={{
              background: "#fafafa",
              borderRadius: 12,
              padding: 24,
              textAlign: "center",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                maxWidth: 400,
                height: "auto",
                objectFit: "contain",
              }}
            />
          </div>
        </Col>

        {/* Thông tin sản phẩm bên phải */}
        <Col xs={24} lg={12}>
          <Title level={2} style={{ marginBottom: 16 }}>
            {product.name}
          </Title>

          {/* Đánh giá và tình trạng */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 16,
            }}
          >
            <Rate
              disabled
              defaultValue={4.5}
              allowHalf
              style={{ fontSize: 16 }}
            />
            <Text style={{ color: "#666" }}>(150 Reviews)</Text>
            <Tag color="green">In Stock</Tag>
          </div>

          {/* Giá */}
          <Title level={1} style={{ color: "#DB4444", marginBottom: 24 }}>
            ${product.price}
          </Title>

          {/* Mô tả */}
          <Paragraph
            style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 24 }}
          >
            PlayStation 5 Controller Skin High quality vinyl with air channel
            adhesive for easy bubble free install & mess free removal Pressure
            sensitive.
          </Paragraph>

          {/* Tùy chọn màu sắc */}
          <div style={{ marginBottom: 24 }}>
            <Text strong style={{ display: "block", marginBottom: 8 }}>
              Colours:
            </Text>
            <Space>
              {colors.map((color) => (
                <div
                  key={color.value}
                  onClick={() => setSelectedColor(color.value)}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: color.color,
                    border:
                      selectedColor === color.value
                        ? "2px solid #000"
                        : "2px solid #ddd",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                />
              ))}
            </Space>
          </div>

          {/* Tùy chọn kích thước */}
          <div style={{ marginBottom: 24 }}>
            <Text strong style={{ display: "block", marginBottom: 8 }}>
              Size:
            </Text>
            <Space>
              {sizes.map((size) => (
                <Button
                  key={size}
                  type={selectedSize === size ? "primary" : "default"}
                  style={{
                    minWidth: 48,
                    height: 40,
                    borderRadius: 4,
                    border:
                      selectedSize === size ? "none" : "1px solid #d9d9d9",
                    backgroundColor: selectedSize === size ? "#DB4444" : "#fff",
                    color: selectedSize === size ? "#fff" : "#000",
                  }}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </Button>
              ))}
            </Space>
          </div>

          {/* Số lượng và nút mua */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 32,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #d9d9d9",
                borderRadius: 4,
              }}
            >
              <Button
                icon={<MinusOutlined />}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{ border: "none", borderRadius: 0 }}
              />
              <InputNumber
                value={quantity}
                onChange={setQuantity}
                min={1}
                style={{ border: "none", textAlign: "center", width: 60 }}
              />
              <Button
                icon={<PlusOutlined />}
                onClick={() => setQuantity(quantity + 1)}
                style={{ border: "none", borderRadius: 0 }}
              />
            </div>
            <Button
              type="primary"
              size="large"
              style={{
                background: "#DB4444",
                border: "none",
                borderRadius: 4,
                height: 48,
                padding: "0 32px",
                fontWeight: 600,
              }}
            >
              Buy Now
            </Button>
            <Button
              size="large"
              icon={<HeartOutlined />}
              style={{
                height: 48,
                width: 48,
                borderRadius: 4,
                border: "1px solid #d9d9d9",
              }}
            />
          </div>

          <Divider />

          {/* Thông tin giao hàng */}
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <TruckOutlined style={{ fontSize: 20, color: "#52c41a" }} />
                <Text strong>Free Delivery</Text>
              </div>
              <Text style={{ color: "#666", fontSize: 14 }}>
                Enter your postal code for Delivery Availability
              </Text>
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <ReloadOutlined style={{ fontSize: 20, color: "#1890ff" }} />
                <Text strong>Return Delivery</Text>
              </div>
              <Text style={{ color: "#666", fontSize: 14 }}>
                Free 30 Days Delivery Returns. Details
              </Text>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default DetailProduct;
