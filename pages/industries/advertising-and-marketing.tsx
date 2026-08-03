import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const AdvertisingAndMarketing: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.advertising}>
        <SectionOne data={data.advertising.secone} />
        <SectionTwo data={data.advertising.sectwo} />
        <SectionThree data={data.advertising.secthree} />
        <SectionFive data={data.advertising.secfive} />
      </CustomLayout>
    </>
  );
};

export default AdvertisingAndMarketing;
