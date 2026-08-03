import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import data from "@/data/use-cases.json";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";

const ClickToCall: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.clicktocall}>
        <SectionOne data={data.clicktocall.secone} />
        <SectionTwo data={data.clicktocall.sectwo} />
        <SectionThree data={data.clicktocall.secthree} />
        <SectionFour data={data.clicktocall.secfour} />
      </CustomLayout>
    </>
  );
};

export default ClickToCall;
