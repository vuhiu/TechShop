import React from "react";
import { Layout, Row, Col, Input, Button, Typography, Space } from "antd";
import {
  SendOutlined,
  FacebookFilled,
  TwitterOutlined,
  InstagramFilled,
  LinkedinFilled,
} from "@ant-design/icons";

const { Footer } = Layout;
const { Title, Text, Link } = Typography;

const qrImg =
  "https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=https://yourapp.com";
const googlePlay =
  "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg";
const appStore =
  "https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg";

const AppFooter = () => (
  <Footer
    style={{ background: "#141414", color: "#fff", padding: "48px 0 16px 0" }}
  >
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px" }}>
      <Row gutter={[32, 32]} justify="space-between">
        {/* Exclusive - Subscribe */}
        <Col xs={24} sm={12} md={8} lg={5}>
          <Title level={4} style={{ color: "#fff", marginBottom: 8 }}>
            Exclusive
          </Title>
          <Text style={{ color: "#fff", fontWeight: 500 }}>Subscribe</Text>
          <div style={{ margin: "16px 0 8px 0" }}>
            <Text style={{ color: "#bfbfbf" }}>
              Get 10% off your first order
            </Text>
          </div>
          <Space.Compact style={{ width: "100%" }}>
            <Input
              style={{
                width: "70%",
                background: "transparent",
                color: "#fff",
                borderColor: "#fff",
              }}
              placeholder="Enter your email"
            />
            <Button
              type="primary"
              icon={<SendOutlined />}
              style={{
                background: "transparent",
                borderColor: "#fff",
                color: "#fff",
              }}
            />
          </Space.Compact>
        </Col>
        {/* Support */}
        <Col xs={24} sm={12} md={8} lg={5}>
          <Title level={5} style={{ color: "#fff", marginBottom: 8 }}>
            Support
          </Title>
          <Text style={{ color: "#bfbfbf" }}>
            111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
          </Text>
          <br />
          <Text style={{ color: "#bfbfbf" }}>exclusive@gmail.com</Text>
          <br />
          <Text style={{ color: "#bfbfbf" }}>+88015-88888-9999</Text>
        </Col>
        {/* Account */}
        <Col xs={24} sm={12} md={8} lg={3}>
          <Title level={5} style={{ color: "#fff", marginBottom: 8 }}>
            Account
          </Title>
          <Space direction="vertical" size={4}>
            <Link style={{ color: "#fff" }}>My Account</Link>
            <Link style={{ color: "#fff" }}>Login / Register</Link>
            <Link style={{ color: "#fff" }}>Cart</Link>
            <Link style={{ color: "#fff" }}>Wishlist</Link>
            <Link style={{ color: "#fff" }}>Shop</Link>
          </Space>
        </Col>
        {/* Quick Link */}
        <Col xs={24} sm={12} md={8} lg={3}>
          <Title level={5} style={{ color: "#fff", marginBottom: 8 }}>
            Quick Link
          </Title>
          <Space direction="vertical" size={4}>
            <Link style={{ color: "#fff" }}>Privacy Policy</Link>
            <Link style={{ color: "#fff" }}>Terms Of Use</Link>
            <Link style={{ color: "#fff" }}>FAQ</Link>
            <Link style={{ color: "#fff" }}>Contact</Link>
          </Space>
        </Col>
        {/* Download App */}
        <Col xs={24} sm={24} md={16} lg={6}>
          <Title level={5} style={{ color: "#fff", marginBottom: 8 }}>
            Download App
          </Title>
          <Text style={{ color: "#bfbfbf" }}>
            Save $3 with App New User Only
          </Text>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              margin: "12px 0",
            }}
          >
            <img
              src={qrImg}
              alt="QR code"
              style={{
                width: 80,
                height: 80,
                background: "#fff",
                borderRadius: 8,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <img src={googlePlay} alt="Google Play" style={{ height: 32 }} />
              <img src={appStore} alt="App Store" style={{ height: 32 }} />
            </div>
          </div>
          <Space size={16}>
            <FacebookFilled style={{ fontSize: 22, color: "#fff" }} />
            <TwitterOutlined style={{ fontSize: 22, color: "#fff" }} />
            <InstagramFilled style={{ fontSize: 22, color: "#fff" }} />
            <LinkedinFilled style={{ fontSize: 22, color: "#fff" }} />
          </Space>
        </Col>
      </Row>
      <div
        style={{
          borderTop: "1px solid #222",
          margin: "32px 0 0 0",
          paddingTop: 16,
          textAlign: "center",
        }}
      >
        <Text style={{ color: "#bfbfbf" }}>
          <span style={{ marginRight: 8 }}>&copy;</span>Copyright Rimel 2022.
          All right reserved
        </Text>
      </div>
    </div>
  </Footer>
);

export default AppFooter;
