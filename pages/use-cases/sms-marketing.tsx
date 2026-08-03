import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import data from "@/data/use-cases.json";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";


const SmsMarketing: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.smsmarketing}>
        <SectionOne data={data.smsmarketing.secone} />
        <SectionTwo data={data.smsmarketing.sectwo} />
        <SectionThree data={data.smsmarketing.secthree} />
        <SectionFour data={data.smsmarketing.secfour} />
      </CustomLayout>
    </>
  );
};

export default SmsMarketing;
