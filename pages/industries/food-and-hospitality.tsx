import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const Hospitals: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.hospitals}>
        <SectionOne data={data.hospitals.secone} />
        <SectionTwo data={data.hospitals.sectwo} />
        <SectionThree data={data.hospitals.secthree} />
        <SectionFive data={data.hospitals.secfive} />
      </CustomLayout>
    </>
  );
};

export default Hospitals;
