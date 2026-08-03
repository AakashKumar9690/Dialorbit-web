import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import data from '@/data/products.json';
import ProductsLayout from "@/components/layout/layouts/ProductLayout";
import SecOne from "@/components/pages/Products/InnerPagesSection/SecOne";
import SecTwo from "@/components/pages/Products/InnerPagesSection/SecTwo";
import SecThree from "@/components/pages/Products/InnerPagesSection/SecThree";
import SecFour from "@/components/pages/Products/InnerPagesSection/SecFour";
import SecBanner from "@/components/pages/Products/InnerPagesSection/SecBanner";

const OrbitInsight: React.FC = () => {
  return (
    <>
      <ProductsLayout breadcrumbData={breadcrumbData.orbitinsight}>
        <SecTwo data={data.orbitinsight.orbittwo} />
        <SecOne data={data.orbitinsight.orbitone} />
        <SecThree data={data.orbitinsight.orbitthree} />
        <SecFour data={data.orbitinsight.orbitfour} />
        <SecBanner data={data.orbitinsight.secBanner} />
      </ProductsLayout>
    </>
  );
};

export default OrbitInsight;
