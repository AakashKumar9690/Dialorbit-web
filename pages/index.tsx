import React from "react";
import CoreLayout from "@/components/layout/layouts/CoreLayout";
import Banner from "@/components/pages/home/Banner";
import Blog from "@/components/pages/home/Blog";
import Buy from "@/components/pages/home/Buy";
import Customer from "@/components/Sections/Customer";
import Products from "@/components/pages/home/Products";
import Pricing from "@/components/Sections/Pricing";
import Service from "@/components/pages/home/Service";
import Testimonial from "@/components/Sections/Testimonial";
import data from "@/data/home.json";
import UseCasesSection from "@/components/Sections/UseCasesSection";
import UpdateSection from "@/components/pages/home/UpdateSection";
import Breadcrumb from "@/components/Breadcrumb";
import breadcrumbData from "@/data/breadcrumb.json";
import WhyChoose from "@/components/pages/home/WhyChoose";
import Product from "@/components/pages/home/Product";
import TrialSection from "@/components/Sections/TrialSection";

const Home: React.FC = () => {
  return (
    <>
      <CoreLayout>
        <Breadcrumb data={breadcrumbData.home}/>
        {/* <Product /> */}
        <Products data={data.products} />
        <WhyChoose data={{ whychoose: { one: data.whychoose.one, two: data.whychoose.two } }} />
        <Customer />
        <UseCasesSection data={data.usecases} showExploreButton={true} />
        <Buy data={data.buy} />
        <Service data={data.service} />
        {/* <Pricing/>
        <UpdateSection />
        <Blog data={data.blog} /> */}
        <Testimonial/>
        <TrialSection />
      </CoreLayout>
    </>
  );
};

export default Home;
