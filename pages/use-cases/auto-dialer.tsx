import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import data from "@/data/use-cases.json";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";

const AutoDialer: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.autodialer}>
        <SectionOne data={data.autodialer.secone} />
        <SectionTwo data={data.autodialer.sectwo} />
        <SectionThree data={data.autodialer.secthree} />
        <SectionFour data={data.autodialer.secfour} />
      </CustomLayout>
    </>
  );
};

export default AutoDialer;
