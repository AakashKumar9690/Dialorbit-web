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

interface ProducutsLayoutProps {
  breadcrumbData: BreadcrumbData;
  children: React.ReactNode;
}

const ProductsLayout: React.FC<ProducutsLayoutProps> = ({breadcrumbData, children}) => {
  return (
    <CoreLayout>
     <Breadcrumb data={breadcrumbData}  />
     {children}
      <Testimonial />
      <TrialSection />
    </CoreLayout>
  );
};

export default ProductsLayout;
