import React, { useEffect } from "react";
import "animate.css";
import { AiOutlineRight } from "react-icons/ai";
import Link from "next/link";
import CustomHeading from "../Elements/CustomHeading";
import UseCasesCard from "../cards/UseCasesCard";

interface UseCase {
  wowDuration: string;
  image: string;
  title: string;
  description: string;
  link: string;
}

interface UseCasesSectionProps {
  data: UseCase[];
  showExploreButton?: boolean;
}

const UseCasesSection: React.FC<UseCasesSectionProps> = ({
  data,
  showExploreButton,
}) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      <section className="iq-fancy-box-section use-cases bg bg-blue-dark-gradient">
        <div className="container">
          <CustomHeading
            title="Use"
            titleSpan="Cases"
            subtitle="Explore infinite possibilities to innovate your business communications"
            className="custom-heading"
            titleClassName="custom-title"
            subtitleClassName="custom-subtitle"
          />
          <div className="box-grid">
            {data.map((row, index) => (
              <UseCasesCard
                key={index}
                imageSrc={row.image}
                title={row.title}
                description={row.description}
                linkHref={row.link}
                wowDelay={row.wowDuration}
              />
            ))}
          </div>
          {showExploreButton && (
            <div className="col-12 text-center my-6">
              <Link
                className="iq-button iq-btn-round d-inline shadow-sm"
                href="/use-cases"
              >
                Explore To Know More
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default UseCasesSection;
