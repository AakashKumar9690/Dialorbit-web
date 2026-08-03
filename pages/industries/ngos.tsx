import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const Ngo: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.ngo}>
        <SectionOne data={data.ngo.secone} />
        <SectionTwo data={data.ngo.sectwo} />
        <SectionThree data={data.ngo.secthree} />
        <SectionFive data={data.ngo.secfive} />
      </CustomLayout>
    </>
  );
};

export default Ngo;
