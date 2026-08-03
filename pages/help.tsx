import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import data from '@/data/innerpages.json';
import GetHelp from "@/components/pages/GetHelp";
import CustomLayout from "@/components/layout/layouts/CustomLayout";

const Help: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.help}>
        <GetHelp data={data.help} />
      </CustomLayout>
    </>
  );
};

export default Help;
