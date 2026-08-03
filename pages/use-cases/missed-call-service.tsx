import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import data from "@/data/use-cases.json";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";

const MissedCallService: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.missed}>
        <SectionOne data={data.missed.secone} />
        <SectionTwo data={data.missed.sectwo} />
        <SectionThree data={data.missed.secthree} />
        <SectionFour data={data.missed.secfour} />
      </CustomLayout>
    </>
  );
};

export default MissedCallService;
