import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  message,
  Space,
  Divider,
} from "antd";
import { Link, useNavigate } from "react-router-dom";
import {
  UserAddOutlined,
  MailOutlined,
  LockOutlined,
  UserOutlined,
} from "@ant-design/icons";
import axios from "axios";

const { Title, Text } = Typography;

export default function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async values => {
    setLoading(true);
    try {
      // Gọi API đăng ký
      const response = await axios.post("http://localhost:3000/register", {
        fullname: values.fullname,
        email: values.email,
        password: values.password,
      });

      if (response.status === 201) {
        message.success("Đăng ký thành công! Vui lòng đăng nhập.");
        navigate("/login");
      }
    } catch (error) {
      console.error("Registration error:", error);
      if (error.response?.status === 409) {
        message.error("Email đã tồn tại! Vui lòng sử dụng email khác.");
      } else if (error.response?.status === 400) {
        message.error("Dữ liệu không hợp lệ! Vui lòng kiểm tra lại.");
      } else {
        message.error("Đăng ký thất bại! Vui lòng thử lại sau.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "20px",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: "450px",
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
            <UserAddOutlined style={{ marginRight: "8px" }} />
            Đăng Ký
          </Title>
          <Text type="secondary" style={{ fontSize: "16px" }}>
            Tạo tài khoản mới để bắt đầu mua sắm
          </Text>
        </div>

        <Form
          name="register"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            label={
              <Text strong style={{ fontSize: "14px", color: "#333" }}>
                Họ và tên
              </Text>
            }
            name="fullname"
            rules={[
              { required: true, message: "Vui lòng nhập họ tên!" },
              { min: 2, message: "Họ tên phải có ít nhất 2 ký tự!" },
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Nhập họ và tên của bạn"
              style={{
                borderRadius: "8px",
                border: "1px solid #d9d9d9",
                padding: "12px 16px",
                fontSize: "14px",
              }}
            />
          </Form.Item>

          <Form.Item
            label={
              <Text strong style={{ fontSize: "14px", color: "#333" }}>
                Email
              </Text>
            }
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email!" },
              { type: "email", message: "Email không hợp lệ!" },
              
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="example@email.com"
              style={{
                borderRadius: "8px",
                border: "1px solid #d9d9d9",
                padding: "12px 16px",
                fontSize: "14px",
              }}
            />
          </Form.Item>

          <Form.Item
            label={
              <Text strong style={{ fontSize: "14px", color: "#333" }}>
                Mật khẩu
              </Text>
            }
            name="password"
            rules={[
              { required: true, message: "Vui lòng nhập mật khẩu!" },
              { min: 6, message: "Mật khẩu phải có ít nhất 6 ký tự!" },
              
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Nhập mật khẩu"
              style={{
                borderRadius: "8px",
                border: "1px solid #d9d9d9",
                padding: "12px 16px",
                fontSize: "14px",
              }}
            />
          </Form.Item>

         

          <Form.Item style={{ marginTop: "24px" }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              size="large"
              style={{
                width: "100%",
                borderRadius: "8px",
                height: "48px",
                fontSize: "16px",
                fontWeight: "500",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                border: "none",
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
              }}
            >
              Đăng Ký
            </Button>
          </Form.Item>
        </Form>

        <Divider style={{ margin: "24px 0" }} />

        <div style={{ textAlign: "center" }}>
          <Text type="secondary" style={{ fontSize: "14px" }}>
            Đã có tài khoản?{" "}
            <Link
              to="/login"
              style={{
                color: "#1890ff",
                fontWeight: "500",
                textDecoration: "none",
              }}
            >
              Đăng nhập ngay
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
}
