import React from "react";
import data from "@/data/common.json";
import breadcrumbData from "@/data/breadcrumb.json";
import UseCasesSection from "@/components/Sections/UseCasesSection";
import CustomLayout from "@/components/layout/layouts/CustomLayout";

const Industries: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.industries}>
        <UseCasesSection data={data.usecases} />
      </CustomLayout>
    </>
  );
};

export default Industries;
