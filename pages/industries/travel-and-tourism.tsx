import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const TravelAndTourism: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.travel}>
        <SectionOne data={data.travel.secone} />
        <SectionTwo data={data.travel.sectwo} />
        <SectionThree data={data.travel.secthree} />
        <SectionFive data={data.travel.secfive} />
      </CustomLayout>
    </>
  );
};

export default TravelAndTourism;
