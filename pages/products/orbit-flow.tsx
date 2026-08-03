import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import data from '@/data/products.json';
import ProductsLayout from "@/components/layout/layouts/ProductLayout";
import SecOne from "@/components/pages/Products/InnerPagesSection/SecOne";
import SecTwo from "@/components/pages/Products/InnerPagesSection/SecTwo";
import SecThree from "@/components/pages/Products/InnerPagesSection/SecThree";
import SecFour from "@/components/pages/Products/InnerPagesSection/SecFour";
import SecBanner from "@/components/pages/Products/InnerPagesSection/SecBanner";

const OrbitFlow: React.FC = () => {
  return (
    <>
      <ProductsLayout breadcrumbData={breadcrumbData.orbitflow}>
        <SecTwo data={data.orbitflow.orbittwo} />
        <SecOne data={data.orbitflow.orbitone} />
        <SecThree data={data.orbitflow.orbitthree} />
        <SecFour data={data.orbitflow.orbitfour} />
        <SecBanner data={data.orbitflow.secBanner} />
      </ProductsLayout>
    </>
  );
};

export default OrbitFlow;
