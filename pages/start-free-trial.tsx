import React from "react";
import CoreLayout from "@/components/layout/layouts/CoreLayout";
import FreeTrial from "@/components/pages/Free-Trail";
import Testimonial from "@/components/Sections/Testimonial";
import TrialSection from "@/components/Sections/TrialSection";
import Customer from "@/components/Sections/Customer";

const StartFreeTrial: React.FC = () => {
  return (
    <>
      <CoreLayout>
        <FreeTrial />
        <Customer />
        <Testimonial />
        <TrialSection />
      </CoreLayout>
    </>
  );
};

export default StartFreeTrial;
