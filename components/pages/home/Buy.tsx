import BuyItem from "@/components/cards/BuyItem";
import CustomHeading from "@/components/Elements/CustomHeading";
import React from "react";

const Buy: React.FC<any> = () => {
  const buyItems = [
    {
      imageSrc: "/assets/images/buy/browse.svg",
      altText: "Browse",
      stepNumber: "1",
      description: "Browse Products",
      arrowColor: "#d75632",
      markerColors: "#e6af45",
    },
    {
      imageSrc: "/assets/images/buy/choose.svg",
      altText: "Choose Plan",
      stepNumber: "2",
      description: "Choose Plan",
      arrowColor: "#e6af45",
      markerColors: "#89b44b",
    },
    {
      imageSrc: "/assets/images/buy/user.svg",
      altText: "Choose",
      stepNumber: "3",
      description: "Login/Register",
      arrowColor: "#89b44b",
      markerColors: "#5fb49f",
    },
    {
      imageSrc: "/assets/images/buy/review.svg",
      altText: "User",
      stepNumber: "4",
      description: "Review Order",
      arrowColor: "#5fb49f",
      markerColors: "#2e7ca6",
    },
    {
      imageSrc: "/assets/images/buy/payment.svg",
      altText: "Review",
      stepNumber: "5",
      description: "Payment",
      arrowColor: "white",
      markerColors: "orange",
    },
  ];

  return (
    <>
      <section className="buy-sec bg bg-blue-light-gradient">
        <div className="container">
          <CustomHeading
            title="How To "
            titleSpan="Buy"
            subtitle="Get started in less than 10 minutes. No up-front commitment."
            className="custom-heading"
            titleClassName="custom-title"
            subtitleClassName="custom-subtitle"
          />
          </div>
          <div className="container">
          <div className="buy-inner-sec">
            {buyItems.map((item, index) => (
              <BuyItem
                key={index}
                imageSrc={item.imageSrc}
                altText={item.altText}
                stepNumber={item.stepNumber}
                description={item.description}
                arrowColor={item.arrowColor}
                markerColors={item.markerColors}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Buy;
