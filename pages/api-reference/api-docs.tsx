import React from "react";
import ApiDocs from "@/components/pages/ApiReferencePage/api-doc";
import CoreLayout from "@/components/layout/layouts/CoreLayout";

const Apidoc: React.FC = () => {
  return (
    <>
        <CoreLayout headerClassName="api-docs-header">
        <ApiDocs />
      </CoreLayout>
    </>
  );
};

export default Apidoc;
