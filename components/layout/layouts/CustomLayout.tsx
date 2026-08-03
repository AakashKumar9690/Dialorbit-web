import React from "react";
import Testimonial from "@/components/Sections/Testimonial";
import CoreLayout from "./CoreLayout";
import Customer from "@/components/Sections/Customer";
import Breadcrumb from "@/components/Breadcrumb";
import TrialSection from "@/components/Sections/TrialSection";

interface BreadcrumbData {
  titlepart1: string;
  titlepart2: string;
  subtitle: string;
  imgsrc: string;
  showFreeTrial: boolean;
}

interface CustomLayoutProps {
  breadcrumbData: BreadcrumbData;
  children: React.ReactNode;
}

const CustomLayout: React.FC<CustomLayoutProps> = ({
  breadcrumbData,
  children,
}) => {
  return (
    <CoreLayout>
      <Breadcrumb data={breadcrumbData} />
      {children}
      <Customer />
      <Testimonial />
      <TrialSection />
    </CoreLayout>
  );
};

export default CustomLayout;
