import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  message,
  Divider,
  Checkbox,
} from "antd";
import { Link, useNavigate } from "react-router-dom";
import { LoginOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import axios from "axios";

const { Title, Text } = Typography;

export default function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const onFinish = async values => {
    setLoading(true);
    try {
      // Gọi API đăng nhập
      const response = await axios.post("http://localhost:3000/login", {
        email: values.email,
        password: values.password,
      });

      if (response.status === 200) {
        const userData = response.data;

        // Lưu accessToken vào localStorage
        localStorage.setItem("accessToken", userData.accessToken);

        message.success("Đăng nhập thành công!");
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error);
      if (error.response?.status === 401) {
        message.error("Email hoặc mật khẩu không đúng!");
      } else if (error.response?.status === 404) {
        message.error("Tài khoản không tồn tại!");
      } else {
        message.error("Đăng nhập thất bại! Vui lòng thử lại sau.");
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
            <LoginOutlined style={{ marginRight: "8px" }} />
            Đăng Nhập
          </Title>
          <Text type="secondary" style={{ fontSize: "16px" }}>
            Đăng nhập để tiếp tục mua sắm
          </Text>
        </div>

        <Form
          name="login"
          onFinish={onFinish}
          layout="vertical"
          size="large"
          initialValues={{
            remember: rememberMe,
          }}
        >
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
              {
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Email không đúng định dạng!",
              },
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
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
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

          <Form.Item>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Checkbox
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
                style={{ fontSize: "14px" }}
              >
                Ghi nhớ đăng nhập
              </Checkbox>
              <Link
                to="/forgot-password"
                style={{
                  color: "#1890ff",
                  fontSize: "14px",
                  textDecoration: "none",
                }}
              >
                Quên mật khẩu?
              </Link>
            </div>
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
              Đăng Nhập
            </Button>
          </Form.Item>
        </Form>

        <Divider style={{ margin: "24px 0" }} />

        <div style={{ textAlign: "center" }}>
          <Text type="secondary" style={{ fontSize: "14px" }}>
            Chưa có tài khoản?{" "}
            <Link
              to="/register"
              style={{
                color: "#1890ff",
                fontWeight: "500",
                textDecoration: "none",
              }}
            >
              Đăng ký ngay
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
}
