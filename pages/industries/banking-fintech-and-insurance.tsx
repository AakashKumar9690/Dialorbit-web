import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import data from "@/data/industries.json";
import SectionOne from "@/components/pages/Industry/innerPages/SectionOne";
import SectionFive from "@/components/pages/Industry/innerPages/SectionFive";
import SectionTwo from "@/components/pages/Industry/innerPages/SectionTwo";
import SectionThree from "@/components/pages/Industry/innerPages/SectionThree";

const BankingFintechAndInsurance: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.banking}>
        <SectionOne data={data.banking.secone} />
        <SectionTwo data={data.banking.sectwo} />
        <SectionThree data={data.banking.secthree} />
        <SectionFive data={data.banking.secfive} />
      </CustomLayout>
    </>
  );
};

export default BankingFintechAndInsurance;
