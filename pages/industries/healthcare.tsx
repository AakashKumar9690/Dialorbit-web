import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const Healthcare: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.healthcare}>
        <SectionOne data={data.healthcare.secone} />
        <SectionTwo data={data.healthcare.sectwo} />
        <SectionThree data={data.healthcare.secthree} />
        <SectionFive data={data.healthcare.secfive} />
      </CustomLayout>
    </>
  );
};

export default Healthcare;
