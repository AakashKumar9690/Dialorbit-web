import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import data from "@/data/use-cases.json";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";


const VoiceApi: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.voiceapi}>
        <SectionOne data={data.voiceapi.secone} />
        <SectionTwo data={data.voiceapi.sectwo} />
        <SectionThree data={data.voiceapi.secthree} />
        <SectionFour data={data.voiceapi.secfour} />
      </CustomLayout>
    </>
  );
};

export default VoiceApi;
