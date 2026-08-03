import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const Education: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.education}>
        <SectionOne data={data.education.secone} />
        <SectionTwo data={data.education.sectwo} />
        <SectionThree data={data.education.secthree} />
        <SectionFive data={data.education.secfive} />
      </CustomLayout>
    </>
  );
};

export default Education;
