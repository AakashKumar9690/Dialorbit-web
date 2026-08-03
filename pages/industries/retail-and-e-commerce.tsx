import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const ECommerce: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.ecommerce}>
        <SectionOne data={data.ecommerce.secone} />
        <SectionTwo data={data.ecommerce.sectwo} />
        <SectionThree data={data.ecommerce.secthree} />
        <SectionFive data={data.ecommerce.secfive} />
      </CustomLayout>
    </>
  );
};

export default ECommerce;
