import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import data from "@/data/use-cases.json";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";

const SmsApi: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.smsapi}>
        <SectionOne data={data.smsapi.secone} />
        <SectionTwo data={data.smsapi.sectwo} />
        <SectionThree data={data.smsapi.secthree} />
        <SectionFour data={data.smsapi.secfour} />
      </CustomLayout>
    </>
  );
};

export default SmsApi;
