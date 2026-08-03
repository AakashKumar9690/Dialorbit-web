import React, { useState, useEffect } from "react";
import "animate.css";
import { AiFillCheckCircle, AiFillExclamationCircle } from "react-icons/ai";
import { Button } from "react-bootstrap";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import CustomHeading from "@/components/Elements/CustomHeading";
import PricingCard from "@/components/cards/PricingCard";

type Feature = string | { label: string; value: string };

type Plan = {
  label: string;
  price: string;
  features: Feature[];
  duration: string;
};

type AccordionContent = {
  label: string;
  values: string[];
  description: string;
  icon?: string[];
};

type AccordionSection = {
  title: string;
  content: AccordionContent[];
};

interface SecFourProps {
  data: {
    titleone: string;
    titletwo: string;
    subtitle: string;
    monthly: Plan[];
    yearly: Plan[];
    accordionSections: AccordionSection[];
  };
}

const SecFour: React.FC<SecFourProps> = ({ data }) => {
  const [isMonthly, setIsMonthly] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [showPriceTable, setShowPriceTable] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredDescription, setHoveredDescription] = useState<string>("");

  const handleAccordionClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const isPanelActive = (index: number) => activeIndex === index;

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

  const handleComparisonClick = () => {
    setShowPriceTable((prev) => !prev);
  };

  const handleHover = (index: number, description: string) => {
    setHoveredIndex(index);
    setHoveredDescription(description);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    setHoveredDescription("");
  };

  const renderIcon = (icon: string | undefined) => {
    switch (icon) {
      case "yes":
        return <AiFillCheckCircle />;
      case "no":
        return "-";
      default:
        return null;
    }
  };

  return (
    <section
      className="iq-pricing-section bg bg-blue-light pb-0"
      data-wow-duration="0.6s"
    >
      <div className="container">
        <CustomHeading
          title={data.titleone}
          titleSpan={data.titletwo}
          subtitle={data.subtitle}
          className="custom-heading pb-0"
          titleClassName="custom-title"
          subtitleClassName="custom-subtitle"
        />
        <div className="pricing-toggle mb-5">
          <span
            className={`pricing-toggle-label ${isMonthly ? "active" : ""}`}
            onClick={() => setIsMonthly(true)}
          >
            Monthly
          </span>
          <span
            className={`pricing-toggle-label ${!isMonthly ? "active" : ""}`}
            onClick={() => setIsMonthly(false)}
          >
            Annually
          </span>
        </div>

        <ul className="price-plan-card">
          {(isMonthly ? data.monthly : data.yearly).map((plan, index) => (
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

        <div className="text-center mt-5">
          {!showPriceTable ? (
            <Button
              className="iq-button iq-btn-round d-inline mb-6"
              onClick={handleComparisonClick}
            >
              Show Comparison Prices
            </Button>
          ) : null}
        </div>
      </div>

      {showPriceTable && (
        <div className="container-fluid bg-pricing-section">
          <CustomHeading
            title="Plans & "
            titleSpan="Features"
            subtitle="Ideal for Businesses to support their Customers and not for Bulk Calling"
            className="custom-heading"
            titleClassName="custom-title"
            subtitleClassName="custom-subtitle"
          />
          <div className="container">
            <div className="price-table">
              <table className="table-header">
                <thead>
                  <tr>
                    <th>Plans & Features</th>
                    <th>Starter</th>
                    <th>Basic</th>
                    <th>Advanced</th>
                    <th>Premium</th>
                  </tr>
                </thead>
              </table>
              <table className="table-body">
                <tbody>
                  {data.accordionSections.map((section, index) => (
                    <div key={index}>
                      <button
                        className="accordion text-center"
                        onClick={() => handleAccordionClick(index)}
                      >
                        {section.title}
                        {isPanelActive(index) ? (
                          <BsChevronUp />
                        ) : (
                          <BsChevronDown />
                        )}
                      </button>
                      {isPanelActive(index) && (
                        <div className="panel">
                          <table className="table">
                            <tbody>
                              {section.content.map((item, idx) => (
                                <tr key={idx}>
                                  <td>
                                    {item.label}
                                    {item.description && (
                                      <>
                                        <AiFillExclamationCircle
                                          onMouseEnter={() =>
                                            handleHover(idx, item.description)
                                          }
                                          onMouseLeave={handleMouseLeave}
                                        />
                                        {hoveredIndex === idx && (
                                          <div className="hover-description">
                                            {hoveredDescription}
                                          </div>
                                        )}
                                      </>
                                    )}
                                  </td>
                                  {item.values.map((value, vIdx) => (
                                    <td key={vIdx}>
                                      {item.icon &&
                                        item.icon[vIdx] &&
                                        renderIcon(item.icon[vIdx])}
                                      {value ? ` ${value}` : null}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="row">
            <div className="col-12 text-center my-5">
              <Button
                className="iq-button iq-btn-round d-inline"
                onClick={handleComparisonClick}
              >
                Hide Comparison Prices
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SecFour;
