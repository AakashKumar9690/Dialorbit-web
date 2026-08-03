import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import data from "@/data/use-cases.json";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";


const TwoFactorAuthentication: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.twofactor}>
        <SectionOne data={data.twofactor.secone} />
        <SectionTwo data={data.twofactor.sectwo} />
        <SectionThree data={data.twofactor.secthree} />
        <SectionFour data={data.twofactor.secfour} />
      </CustomLayout>
    </>
  );
};

export default TwoFactorAuthentication;
