import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const It: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.it}>
        <SectionOne data={data.it.secone} />
        <SectionTwo data={data.it.sectwo} />
        <SectionThree data={data.it.secthree} />
        <SectionFive data={data.it.secfive} />
      </CustomLayout>
    </>
  );
};

export default It;
