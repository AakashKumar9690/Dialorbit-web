import CoreLayout from "@/components/layout/layouts/CoreLayout";
import FreeTrialPage from "@/components/pages/Auth/FreeTrialPage";
import Customer from "@/components/Sections/Customer";

const FreeTrial: React.FC = () => {
  return (
    <>
      <CoreLayout>
        <FreeTrialPage />
        <Customer />
      </CoreLayout>
    </>
  );
};
export default FreeTrial;
