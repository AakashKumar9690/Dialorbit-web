import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import ProductsPage from "@/components/pages/Products";
import data from "@/data/products.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";

const Product: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.product}>
        <ProductsPage data={data.products} />
      </CustomLayout>
    </>
  );
};

export default Product;
