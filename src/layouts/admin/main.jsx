import React, { useState } from "react";
import { Layout, Menu, Input, Badge, Dropdown, Avatar, Button } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  AppstoreOutlined,
  HeartOutlined,
  InboxOutlined,
  UnorderedListOutlined,
  CalendarOutlined,
  CheckSquareOutlined,
  UserOutlined,
  BarChartOutlined,
  TeamOutlined,
  TableOutlined,
  BellOutlined,
  SearchOutlined,
  UserAddOutlined,
  SettingOutlined,
  LogoutOutlined,
  AppstoreAddOutlined,
  FolderOutlined,
} from "@ant-design/icons";
import { Outlet, Link, useLocation } from "react-router";

const { Header, Sider, Content } = Layout;

const AdminLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  // Menu items cho sidebar
  const menuItems = [
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      type: "divider",
    },
    {
      type: "group",
      label: "QUẢN LÝ",
    },
    {
      key: "products",
      icon: <AppstoreOutlined />,
      label: "Sản phẩm",
      children: [
        {
          key: "/admin/list",
          label: <Link to="/admin/list">Danh sách sản phẩm</Link>,
        },
        {
          key: "/admin/add",
          label: <Link to="/admin/add">Thêm sản phẩm</Link>,
        },
      ],
    },
    {
      key: "categories",
      icon: <FolderOutlined />,
      label: "Danh mục",
      children: [
        {
          key: "/admin/categories",
          label: <Link to="/admin/categories">Danh sách danh mục</Link>,
        },
        {
          key: "/admin/categories/add",
          label: <Link to="/admin/categories/add">Thêm danh mục</Link>,
        },
      ],
    },
  ];

  // Xác định key hiện tại dựa trên location
  const getCurrentKey = () => {
    const path = location.pathname;
    if (path.includes("/admin/list") || path.includes("/admin/add")) {
      return "products";
    } else if (path.includes("/admin/categories")) {
      return "categories";
    }
    return "dashboard";
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        style={{
          background: "#f8f9fa",
          borderRight: "1px solid #e8e8e8",
        }}
      >
        <div
          style={{
            padding: "16px",
            textAlign: "center",
            borderBottom: "1px solid #e8e8e8",
            background: "#fff",
          }}
        >
          <h2
            style={{
              margin: 0,
              color: "#1890ff",
              fontSize: collapsed ? "16px" : "20px",
              fontWeight: "bold",
            }}
          >
            {collapsed ? "DS" : "DashStack"}
          </h2>
        </div>

        <Menu
          mode="inline"
          defaultSelectedKeys={[getCurrentKey()]}
          defaultOpenKeys={["products", "categories"]}
          style={{
            borderRight: 0,
            background: "transparent",
            marginTop: "8px",
          }}
          items={menuItems}
        />
      </Sider>

      <Layout>
        <Header
          style={{
            padding: "0 24px",
            background: "#fff",
            borderBottom: "1px solid #e8e8e8",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: "16px",
                width: 64,
                height: 64,
              }}
            />

            <Input
              placeholder="Search"
              prefix={<SearchOutlined />}
              style={{
                width: 300,
                marginLeft: 16,
                borderRadius: "20px",
              }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <Badge count={5} size="small">
              <Button
                type="text"
                icon={<BellOutlined />}
                style={{ fontSize: "16px" }}
              />
            </Badge>

            <Dropdown
              menu={{
                items: [
                  {
                    key: "profile",
                    icon: <UserOutlined />,
                    label: "Profile",
                  },
                  {
                    key: "settings",
                    icon: <SettingOutlined />,
                    label: "Settings",
                  },
                  {
                    type: "divider",
                  },
                  {
                    key: "register",
                    icon: <UserAddOutlined />,
                    label: (
                      <Link
                        to="/register"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        Sign Up
                      </Link>
                    ),
                  },
                  {
                    type: "divider",
                  },
                  {
                    key: "logout",
                    icon: <LogoutOutlined />,
                    label: "Logout",
                  },
                ],
              }}
              placement="bottomRight"
            >
              <Avatar
                style={{
                  backgroundColor: "#1890ff",
                  cursor: "pointer",
                }}
                icon={<UserOutlined />}
              />
            </Dropdown>
          </div>
        </Header>

        <Content
          style={{
            margin: "24px",
            padding: "24px",
            background: "#fff",
            borderRadius: "8px",
            minHeight: "280px",
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
