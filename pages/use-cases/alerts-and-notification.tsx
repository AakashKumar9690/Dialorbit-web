import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";
import SectionOne from "@/components/pages/UseCaese/innerPages/SectionOne";
import data from "@/data/use-cases.json";
import SectionThree from "@/components/pages/UseCaese/innerPages/SectionThree";
import SectionTwo from "@/components/pages/UseCaese/innerPages/SectionTwo";
import SectionFour from "@/components/pages/UseCaese/innerPages/SectionFour";


const AlertsAndNotification: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.alert}>
        <SectionOne data={data.alert.secone} />
        <SectionTwo data={data.alert.sectwo} />
        <SectionThree data={data.alert.secthree} />
        <SectionFour data={data.alert.secfour} />
      </CustomLayout>
    </>
  );
};

export default AlertsAndNotification;
