import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import data from '@/data/products.json';
import SecOne from "@/components/pages/Products/InnerPagesSection/SecOne";
import SecTwo from "@/components/pages/Products/InnerPagesSection/SecTwo";
import SecThree from "@/components/pages/Products/InnerPagesSection/SecThree";
import ProductsLayout from "@/components/layout/layouts/ProductLayout";
import SecFour from "@/components/pages/Products/InnerPagesSection/SecFour";
import SecBanner from "@/components/pages/Products/InnerPagesSection/SecBanner";

const OrbitServe: React.FC = () => {

  return (
    <>
      <ProductsLayout breadcrumbData={breadcrumbData.orbitserve}>
        <SecTwo data={data.orbitserve.orbittwo} />
        <SecOne data={data.orbitserve.orbitone} />
        <SecThree data={data.orbitserve.orbitthree} />
        <SecFour data={data.orbitserve.orbitfour} />
        <SecBanner data={data.orbitserve.secBanner} />
      </ProductsLayout>
    </>
  );
};

export default OrbitServe;
