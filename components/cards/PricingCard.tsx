import React from "react";
import { BsCheck2All } from "react-icons/bs";

interface PricingCardProps {
  label: string;
  price: string;
  duration: string;
  features: (string | { label: string; value: string })[];
}

const PricingCard: React.FC<PricingCardProps> = ({
  label,
  price,
  duration,
  features,
}) => {
  return (
    <>
      <div
        className={`iq-price-container iq-price-table-6 text-center iq-box-shadow`}
        data-wow-duration={duration}
      >
        <div className="iq-price-header bg-light">
          <span className="iq-price-label">{label}</span>
          <h4 className="iq-price">
            {price} <span>Month</span>
            <span className="iq-price-desc"></span>
          </h4>
        </div>
        <div className="iq-price-body">
          <ul className="iq-price-service">
            {features.map((feature, idx) =>
              typeof feature === "string" ? (
                <li key={idx} className="inactive">
                  <BsCheck2All /> <span>{feature}</span>
                </li>
              ) : (
                <li key={idx} className="inactive add-price">
                  <BsCheck2All /> <span> {feature.label}</span>
                  <span className="main">{feature.value}</span>
                </li>
              )
            )}
          </ul>
        </div>
        <div className="iq-price-footer">
          <div className="iq-btn-container">
            <a className="iq-button iq-btn-round d-inline" href="">
              Start Free Trial
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default PricingCard;
