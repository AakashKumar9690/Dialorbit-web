import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import data from "@/data/use-cases.json";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";


const VirturalNumber: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.virturalnumber}>
        <SectionOne data={data.virturalnumber.secone} />
        <SectionTwo data={data.virturalnumber.sectwo} />
        <SectionThree data={data.virturalnumber.secthree} />
        <SectionFour data={data.virturalnumber.secfour} />
      </CustomLayout>
    </>
  );
};

export default VirturalNumber;
