import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import PrivacyLayout from "@/components/layout/layouts/PrivacyLayout";
import Privacy_Policy from "@/components/pages/LegalPages/Privacy_Policy";

const PrivacyPolicy: React.FC = () => {
  return (
    <>
      <PrivacyLayout breadcrumbData={breadcrumbData.privacy_policy}>
        <Privacy_Policy />
      </PrivacyLayout>
    </>
  );
};

export default PrivacyPolicy;
