import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/use-cases.json";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";


const CallForwarding: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.callforwarding}>
        <SectionOne data={data.callforwarding.secone} />
        <SectionTwo data={data.callforwarding.sectwo} />
        <SectionThree data={data.callforwarding.secthree} />
        <SectionFour data={data.callforwarding.secfour} />
      </CustomLayout>
    </>
  );
};

export default CallForwarding;
