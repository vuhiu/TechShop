import React from "react";
import { Layout, Menu, Input } from "antd";
import {
  HeartOutlined,
  ShoppingCartOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Link } from "react-router";

const { Header } = Layout;

const items = [
  { label: "Home", key: "home" },
  { label: "Contact", key: "contact" },
  { label: "About", key: "about" },
  { label: "Sign Up", key: "register" },
];

const AppHeader = ({ setSearch }) => {
  return (
    <Header
      style={{
        background: "#fff",
        padding: 0,
        boxShadow: "0 1px 4px rgba(0,21,41,.08)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: 1400,
          margin: "0 auto",
          height: 64,
          padding: "0 24px",
        }}
      >
       
        <a href="/" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={{ fontWeight: 700, fontSize: 22, letterSpacing: 1 }}>
            Exclusive
          </div>
        </a>
        
        <Menu
          mode="horizontal"
          defaultSelectedKeys={["home"]}
          items={items}
          style={{
            borderBottom: "none",
            minWidth: 350,
            fontSize: 15,
            flex: 1,
            justifyContent: "center",
            display: "flex",
            background: "transparent",
          }}
        />
       
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <Input
            placeholder="What are you looking for?"
            prefix={<SearchOutlined style={{ color: "#bfbfbf" }} />}
            style={{
              width: 220,
              background: "#f4f4f4",
              border: "none",
              borderRadius: 4,
            }}
            onChange={(e) => setSearch(e.target.value)}
          />
          <HeartOutlined
            style={{ fontSize: 22, marginLeft: 8, cursor: "pointer" }}
          />
          <ShoppingCartOutlined
            style={{ fontSize: 22, marginLeft: 8, cursor: "pointer" }}
          />
        </div>
      </div>
    </Header>
  );
};

export default AppHeader;
