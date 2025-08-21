import { Menu, Button, Carousel } from "antd";
import { RightOutlined, AppleFilled } from "@ant-design/icons";

const categories = [
  { label: "Woman's Fashion" },
  { label: "Men's Fashion" },
  { label: "Electronics" },
  { label: "Home & Lifestyle" },
  { label: "Medicine" },
  { label: "Sports & Outdoor" },
  { label: "Baby's & Toys" }
];

const bannerSlides = [
  {
    title: "iPhone 14 Series",
    desc: "Up to 10% off Voucher",
    img: "https://vcdn1-sohoa.vnecdn.net/2022/09/08/Apple-iPhone-14-Pro-iPhone-14-8382-5558-1662584561.jpg?w=460&h=0&q=100&dpr=2&fit=crop&s=VyZXzKf0MODvYRlVzyNMxw",
    bg: "#000",
  },

];

function Banner() {
  return (
    <div style={{ display: "flex", gap: 24, margin: 24 }}>
      {/* Menu bên trái */}
      <div
        style={{
          minWidth: 200,
          background: "#fff",
          borderRadius: 8,
          boxShadow: "0 1px 4px #eee",
        }}
      >
        <Menu
          mode="vertical"
          style={{
            border: "none",
            fontWeight: 500,
            fontSize: 16,
            minHeight: 300,
          }}
          items={categories.map((cat, idx) => ({
            key: idx,
            label: cat.label,
            icon: idx < 2 ? <RightOutlined /> : null,
            style: { display: "flex", alignItems: "center" },
          }))}
        />
      </div>
      {/* Banner bên phải */}
      <div style={{ flex: 1 }}>
        <Carousel dots={true} autoplay>
          {bannerSlides.map((slide, idx) => (
            <div key={idx}>
              <div
                style={{
                  background: slide.bg,
                  borderRadius: 12,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  minHeight: 320,
                  padding: "32px 48px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{ flex: 1 }}>
                  <AppleFilled style={{ fontSize: 32, color: "#fff" }} />
                  <div style={{ fontSize: 16, margin: "12px 0 0 0" }}>
                    {slide.title}
                  </div>
                  <div
                    style={{ fontSize: 40, fontWeight: 700, margin: "12px 0" }}
                  >
                    {slide.desc}
                  </div>
                  <Button
                    type="default"
                    size="large"
                    style={{
                      background: "#fff",
                      color: "#000",
                      fontWeight: 600,
                      borderRadius: 24,
                      marginTop: 16,
                    }}
                  >
                    Shop Now <RightOutlined />
                  </Button>
                </div>
                <img
                  src={slide.img}
                  alt="banner"
                  style={{
                    height: 220,
                    objectFit: "contain",
                    marginLeft: 32,
                    filter: "drop-shadow(0 8px 32px #0008)",
                  }}
                />
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
}

export default Banner;
