import { Card, Typography } from "antd";

const { Title, Text } = Typography;

const categories = [
  {
    name: "iPhone 11",
    img: "https://product.hstatic.net/1000063620/product/iphone_11-mhm__5__53e28ff5d27d44f499cac4ad5f888d97_1024x1024.jpg",
  },
  {
    name: "iPhone 12",
    img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/1/5/15_2_8_1.jpg",
  },
  {
    name: "iPhone 13",
    img: "https://cdn.tgdd.vn/Products/Images/42/250258/s16/iphone-13-blue-1-2-3-650x650.png",
  },
  {
    name: "iPhone 14",
    img: "https://i5.walmartimages.com/seo/Used-Apple-iPhone-14-Pro-Max-256GB-Deep-Purple-Unlocked-MQ8W3LL-A-Used-Good-Condition_cb8f75e5-1b8e-4c06-9776-0d995a314ada.88ab53492f6fe7e653033585616419b1.jpeg",
  },
  {
    name: "iPhone 15",
    img: "https://coscomputers.com/storage/2024/09/apple-iphone-15-1.jpg",
  },
];

function Category({ onCategorySelect, selectedCategory }) {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 24 }}>
      <Title
        level={2}
        style={{ fontWeight: 700, marginBottom: 32, textAlign: "center" }}
      >
        DANH MỤC
      </Title>
      <div
        style={{
          display: "flex",
          gap: 24,
          flexWrap: "nowrap",
          overflowX: "auto",
          justifyContent: "center",
          paddingBottom: 8,
        }}
      >
        {categories.map((cat) => (
          <Card
            key={cat.name}
            hoverable
            onClick={() => onCategorySelect && onCategorySelect(cat.name)}
            style={{
              width: 160,
              minWidth: 160,
              textAlign: "center",
              borderRadius: 12,
              borderColor: selectedCategory === cat.name ? "#DB4444" : "#eee",
              borderWidth: selectedCategory === cat.name ? 2 : 1,
              cursor: "pointer",
              flex: "0 0 auto",
              transition: "all 0.2s",
            }}
            styles={{ body: { padding: 20 } }}
          >
            <img
              src={cat.img}
              alt={cat.name}
              style={{
                width: 150,
                height: 80,
                objectFit: "contain",
                marginBottom: 16,
                opacity: selectedCategory === cat.name ? 1 : 0.8,
              }}
            />
            <Text
              style={{
                fontWeight: selectedCategory === cat.name ? 600 : 500,
                fontSize: 16,
                color: selectedCategory === cat.name ? "#DB4444" : "#000",
              }}
            >
              {cat.name}
            </Text>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Category;
