
import React from "react";
import AboutSecFour from "@/components/pages/About/AboutSecFour";
import AboutSecThree from "@/components/pages/About/AboutSecThree";
import AboutSecTwo from "@/components/pages/About/AboutSecTwo";
import AboutSecOne from "@/components/pages/About/AboutSecOne";
import data from "@/data/about.json";
import breadcrumbData from "@/data/breadcrumb.json";
import CustomLayout from "@/components/layout/layouts/CustomLayout";

const About: React.FC = () => {
  return (
    <>
      <CustomLayout breadcrumbData={breadcrumbData.about}>
        <AboutSecThree data={data.secthree} />
        <AboutSecTwo data={data.sectwo} />
        <AboutSecOne data={data.secone} />
        {/* <AboutSecFour data={data.secfour} /> */}
      </CustomLayout>
    </>
  );
};

export default About;
