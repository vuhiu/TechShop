import { useRoutes } from "react-router";

import ListProduct from "./components/client/ListProduct";
import Category from "./components/client/Category";
import DetailProduct from "./components/client/DetailProduct";

import { useState } from "react";
import AdminLayout from "./layouts/admin/main";
import AddProduct from "./components/admin/product/add";
import UpdateProduct from "./components/admin/product/update";
import ListProductAdmin from "./components/admin/product/list";
import ClientLayout from "./layouts/client/client";
import AppHeader from "./layouts/client/header";
import RegisterPage from "./components/client/register";
import LoginPage from "./components/client/login";

// Import category components
import CategoryList from "./components/admin/category/list";
import AddCategory from "./components/admin/category/add";
import EditCategory from "./components/admin/category/edit";

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const routes = useRoutes([
    {
      //trang admin
      path: "/admin",
      element: <AdminLayout />,
      children: [
        {
          path: "list",
          element: <ListProductAdmin />,
        },
        {
          path: "add",
          element: <AddProduct />,
        },
        {
          path: "products/:id/edit",
          element: <UpdateProduct />,
        },
        // Category routes
        {
          path: "categories",
          element: <CategoryList />,
        },
        {
          path: "categories/add",
          element: <AddCategory />,
        },
        {
          path: "categories/:id/edit",
          element: <EditCategory />,
        },
      ],
    },
    {
      //trang client
      path: "",
      element: (
        <>
          <AppHeader setSearch={setSearch} />
          <ClientLayout />
        </>
      ),
      children: [
        {
          path: "",
          element: (
            <>
              <Category setSelectedCategory={setSelectedCategory} />
              <ListProduct
                search={search}
                selectedCategory={selectedCategory}
              />
            </>
          ),
        },
        {
          path: "/detail/:id",
          element: <DetailProduct />,
        },
        {
          path: "register",
          element: <RegisterPage />,
        },
        {
          path: "login",
          element: <LoginPage />,
        },
      ],
    },
  ]);
  return <div style={{ width: "100vw" }}>{routes}</div>;
}

export default App;
