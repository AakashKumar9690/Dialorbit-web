import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/use-cases.json";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";

const CloudIvr: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.cloudivr}>
        <SectionOne data={data.cloudivr.secone} />
        <SectionTwo data={data.cloudivr.sectwo} />
        <SectionThree data={data.cloudivr.secthree} />
        <SectionFour data={data.cloudivr.secfour} />
      </CustomLayout>
    </>
  );
};

export default CloudIvr;
