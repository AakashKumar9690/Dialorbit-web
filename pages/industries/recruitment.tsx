import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const Recruitment: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.recruitment}>
        <SectionOne data={data.recuritment.secone} />
        <SectionTwo data={data.recuritment.sectwo} />
        <SectionThree data={data.recuritment.secthree} />
        <SectionFive data={data.recuritment.secfive} />
      </CustomLayout>
    </>
  );
};

export default Recruitment;
