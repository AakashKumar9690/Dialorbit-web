import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
// import SectionFour from "@/components/pages/Industry/innerPages/SectionFour";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const RealEstate: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.realestate}>
        <SectionOne data={data.realstate.secone} />
        <SectionTwo data={data.realstate.sectwo} />
        <SectionThree data={data.realstate.secthree} />
        {/* <SectionFour data={data.realstate.secfour}/> */}
        <SectionFive data={data.realstate.secfive} />
      </CustomLayout>
    </>
  );
};

export default RealEstate;
