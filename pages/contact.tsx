import React from "react";
import CoreLayout from "@/components/layout/layouts/CoreLayout";
import breadcrumbData from "@/data/breadcrumb.json";
import Breadcrumb from "@/components/Breadcrumb";
import ContactUs from "@/components/pages/ContactUs";
import TrialSection from "@/components/Sections/TrialSection";

const Contact: React.FC = () => {

  return (
    <CoreLayout>
      <Breadcrumb data={breadcrumbData.contact}/>
      <ContactUs />
      <TrialSection />
    </CoreLayout>
  );
};

export default Contact;
