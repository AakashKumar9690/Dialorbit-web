import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const GlobalBusiness: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.global}>
        <SectionOne data={data.global.secone} />
        <SectionTwo data={data.global.sectwo} />
        <SectionThree data={data.global.secthree} />
        <SectionFive data={data.global.secfive} />
      </CustomLayout>
    </>
  );
};

export default GlobalBusiness;
