import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import data from '@/data/products.json';
import ProductsLayout from "@/components/layout/layouts/ProductLayout";
import SecOne from "@/components/pages/Products/InnerPagesSection/SecOne";
import SecTwo from "@/components/pages/Products/InnerPagesSection/SecTwo";
import SecThree from "@/components/pages/Products/InnerPagesSection/SecThree";
import SecFour from "@/components/pages/Products/InnerPagesSection/SecFour";
import SecBanner from "@/components/pages/Products/InnerPagesSection/SecBanner";
import Testimonial from "@/components/Sections/Testimonial";

const OrbitConnect: React.FC = () => {
  return (
    <>
      <ProductsLayout breadcrumbData={breadcrumbData.orbitconnect}>
        <SecTwo data={data.orbitconnect.orbittwo} />
        <SecOne data={data.orbitconnect.orbitone} />
        <SecThree data={data.orbitconnect.orbitthree} />
        <SecFour data={data.orbitconnect.orbitfour} />
        <SecBanner data={data.orbitconnect.secBanner} />
      </ProductsLayout>
    </>
  );
};

export default OrbitConnect;
