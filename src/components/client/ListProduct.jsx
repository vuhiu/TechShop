import { Button, Card, Rate, Typography, Pagination } from "antd";
import {
  HeartOutlined,
  EyeOutlined,
  FullscreenOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const { Text, Title } = Typography;

function ListProduct({ search, selectedCategory }) {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const ITEMS_PER_PAGE = 6; // 6 sản phẩm trên 1 trang

  const getList = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/products");
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getList();
  }, []);

  // Mapping tên danh mục với category code trong database
  const categoryMapping = {
    "iPhone 11": "IP11",
    "iPhone 12": "IP12",
    "iPhone 13": "IP13",
    "iPhone 14": "IP14",
    "iPhone 15": "IP15",
  };

  // Lọc theo search và selectedCategory
  const filteredProducts = products.filter((p) => {
    const productName = p.name.toLowerCase();

    // Lọc theo search (tìm kiếm trong tên sản phẩm)
    const matchSearch = !search || productName.includes(search.toLowerCase());

    // Lọc theo category (sử dụng trường category trong database)
    let matchCategory = true;
    if (selectedCategory) {
      const categoryCode = categoryMapping[selectedCategory];
      if (categoryCode) {
        matchCategory = p.category === categoryCode;
      }
    }

    return matchSearch && matchCategory;
  });

  // Tính toán phân trang
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Reset về trang 1 khi thay đổi filter
  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory]);



  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll to top khi chuyển trang
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Title
        level={2}
        style={{ fontWeight: 700, marginBottom: 32, textAlign: "center" }}
      >
        DANH SÁCH SẢN PHẨM
        {selectedCategory && (
          <div style={{ fontSize: 16, color: "#666", marginTop: 8 }}>
            Danh mục: {selectedCategory}
          </div>
        )}
        

      </Title>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          justifyContent: "center",
        }}
      >
        {currentProducts.map((p) => {
          
          const rating = p.rating || 4;
          const reviewCount = p.reviewCount || 95;
          return (
            <Card
              key={p.id}
              style={{
                width: 200,
                borderRadius: 10,
                overflow: "hidden",
                boxShadow: "0 2px 8px #f0f1f2",
              }}
              styles={{ body: { padding: 12 } }}
              cover={
                <div
                  style={{
                    position: "relative",
                    background: "#fafafa",
                    borderRadius: 10,
                    padding: 8,
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: 120,
                      objectFit: "contain",
                      borderRadius: 8,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <HeartOutlined
                      style={{
                        fontSize: 18,
                        background: "#fff",
                        borderRadius: "50%",
                        padding: 4,
                        boxShadow: "0 1px 4px #ddd",
                        cursor: "pointer",
                      }}
                    />
                    <EyeOutlined
                      style={{
                        fontSize: 18,
                        background: "#fff",
                        borderRadius: "50%",
                        padding: 4,
                        boxShadow: "0 1px 4px #ddd",
                        cursor: "pointer",
                      }}
                    />
                  </div>
                </div>
              }
            >
              <Button
                type="primary"
                block
                style={{
                  background: "#111",
                  border: "none",
                  margin: "8px 0",
                  fontWeight: 500,
                }}
                icon={<FullscreenOutlined />}
                onClick={() => navigate(`/detail/${p.id}`)}
              >
                Detail
              </Button>
              <div style={{ marginTop: 8 }}>
                <Text strong>{p.name}</Text>
              </div>
              <div style={{ marginTop: 4 }}>
                <Text style={{ color: "#DB4444", fontWeight: 600 }}>
                  ${p.price}
                </Text>
              </div>
              <div
                style={{
                  marginTop: 4,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Rate
                  disabled
                  defaultValue={rating}
                  count={5}
                  style={{ fontSize: 14 }}
                />
                <Text style={{ color: "#bfbfbf", fontSize: 13 }}>
                  ({reviewCount})
                </Text>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Phân trang */}
      {totalPages > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 40,
            marginBottom: 20,
          }}
        >
          <Pagination
            current={currentPage}
            total={totalItems}
            pageSize={ITEMS_PER_PAGE}
            onChange={handlePageChange}
            showSizeChanger={false}
            
           
            style={{
              background: "#fff",
              padding: "16px 24px",
              borderRadius: 8,
              boxShadow: "0 2px 8px #f0f1f2",
            }}
          />
        </div>
      )}

      {filteredProducts.length === 0 && (
        <div style={{ textAlign: "center", padding: "50px 0", color: "#666" }}>
          Không tìm thấy sản phẩm phù hợp
        </div>
      )}
    </>
  );
}

export default ListProduct;
