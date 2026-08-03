import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import ApiReferencePage from "@/components/pages/ApiReferencePage";
import data from '@/data/innerpages.json';
import CustomLayout from "@/components/layout/layouts/CustomLayout";

const ApiReference: React.FC = () => {
  return (
    <>
        <CustomLayout breadcrumbData={breadcrumbData.apireference}>
        <ApiReferencePage data={data.apireference} />
      </CustomLayout>
    </>
  );
};

export default ApiReference;
