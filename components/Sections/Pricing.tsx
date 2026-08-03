import React, { useState, useEffect } from "react";
import "animate.css";
import data from "@/data/common.json"; // Ensure this path is correct
import PricingCard from "../cards/PricingCard";
import CustomHeading from "../Elements/CustomHeading";

// Define the types according to the JSON data structure
type Feature = string | { label: string; value: string };

type Plan = {
  label: string;
  price: string;
  features: Feature[];
  duration: string;
};

interface PricingData {
  title1: string;
  title2: string;
  subtitle: string;
  monthly: Plan[];
  yearly: Plan[];
}

const Pricing: React.FC = () => {
  const [isMonthly, setIsMonthly] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  const handleToggle = () => {
    setIsMonthly((prev) => !prev);
  };

  // Access the Pricing data from the imported JSON
  const pricingData: PricingData = data.Pricing;

  return (
    <section
      className="iq-pricing-section wow fadeInUp bg bg-blue-right-gradient"
      data-wow-duration="0.6s"
    >
      <div className="container">
        <CustomHeading
          title={pricingData.title1}
          titleSpan={pricingData.title2}
          subtitle={pricingData.subtitle}
          className="custom-heading pb-0"
          titleClassName="custom-title"
          subtitleClassName="custom-subtitle"
        />
        <div className="pricing-toggle mb-5">
          <span className={`pricing-toggle-label ${isMonthly ? "active" : ""}`}>
            Monthly
          </span>
          <label className="switch">
            <input
              type="checkbox"
              checked={!isMonthly}
              onChange={handleToggle}
            />
            <span className="slider"></span>
          </label>
          <span
            className={`pricing-toggle-label ${!isMonthly ? "active" : ""}`}
          >
            Yearly
          </span>
        </div>
        <ul className="price-plan-card">
          {(isMonthly ? pricingData.monthly : pricingData.yearly).map((plan, index) => (
            <li key={index}>
              <PricingCard
                label={plan.label}
                price={plan.price}
                duration={plan.duration}
                features={plan.features}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Pricing;
