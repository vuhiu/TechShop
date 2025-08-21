import React, { useState } from "react";
import Category from "./Category";
import ListProduct from "./ListProduct";

function ProductPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleCategorySelect = (categoryName) => {
    // Nếu click lại vào category đang chọn thì bỏ chọn
    if (selectedCategory === categoryName) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryName);
    }
  };

  return (
    <div>
      <Category
        onCategorySelect={handleCategorySelect}
        selectedCategory={selectedCategory}
      />
      <ListProduct search={searchTerm} selectedCategory={selectedCategory} />
    </div>
  );
}

export default ProductPage;
