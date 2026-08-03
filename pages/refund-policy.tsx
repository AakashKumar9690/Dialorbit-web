import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import PrivacyLayout from "@/components/layout/layouts/PrivacyLayout";
import Refund_Policy from "@/components/pages/LegalPages/Refund_Policy";

const RefundPolicy: React.FC = () => {
  return (
    <>
      <PrivacyLayout breadcrumbData={breadcrumbData.refund_policy}>
        <Refund_Policy />
      </PrivacyLayout>
    </>
  );
};

export default RefundPolicy;
