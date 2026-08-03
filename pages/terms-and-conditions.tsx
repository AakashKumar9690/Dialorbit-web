import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import PrivacyLayout from "@/components/layout/layouts/PrivacyLayout";
import TermsAndCondition from "@/components/pages/LegalPages/TermsAndCondition";

const TermsAndConditions: React.FC = () => {
  return (
    <>
      <PrivacyLayout breadcrumbData={breadcrumbData.terms_and_conditions}>
        <TermsAndCondition />
      </PrivacyLayout>
    </>
  );
};

export default TermsAndConditions;
