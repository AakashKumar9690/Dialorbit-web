import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const LogisticsAndManufacturing: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.manufacturing}>
        <SectionOne data={data.manufacturing.secone} />
        <SectionTwo data={data.manufacturing.sectwo} />
        <SectionThree data={data.manufacturing.secthree} />
        <SectionFive data={data.manufacturing.secfive} />
      </CustomLayout>
    </>
  );
};

export default LogisticsAndManufacturing;
