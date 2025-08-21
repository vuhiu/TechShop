import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import AppHeader from "./header";
import AppFooter from "./footer";

import Banner from "./banner";

const { Header, Footer, Content } = Layout;

function ClientLayout() {
    
  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* header */}
     
      <Banner></Banner>
      
      <Content style={{ margin: "16px", padding: 24, background: "#fff" }}>
        {/* outlet: đánh dấu phần nội dung page thay đổi */}
        <Outlet />
      </Content>
      <AppFooter></AppFooter>
        
    </Layout>
  );
}

export default ClientLayout;
