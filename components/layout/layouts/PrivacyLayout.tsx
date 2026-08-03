import React from "react";
import CoreLayout from "./CoreLayout";
import BreadcrumbSecond from "@/components/Breadcrumb/BreadcrumbSecond";

interface BreadcrumbData {
  titlepart1: string;
  titlepart2: string;
  subtitle: string;
}

interface PrivacyLayoutProps {
  breadcrumbData: BreadcrumbData;
  children: React.ReactNode;
}

const PrivacyLayout: React.FC<PrivacyLayoutProps> = ({
  breadcrumbData,
  children,
}) => {
  return (
    <CoreLayout>
      <BreadcrumbSecond data={breadcrumbData}/>
      {children}
    </CoreLayout>
  );
};

export default PrivacyLayout;
