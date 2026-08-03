import React, { useEffect } from "react";
import "animate.css";
import CustomHeading from "@/components/Elements/CustomHeading";

interface Product {
    title: string;
    image: string;
    description: string;
    link: string;
  }
  
  interface ProductsPageProps {
    data: Product[];
  }

const ProductsPage: React.FC<ProductsPageProps> = ({data}) => {

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      <section className="bg bg-blue-light-gradient">
        <div className="container">
        <CustomHeading
          title="Our"
          titleSpan="Products"
          subtitle="A powerful and innovative feature set"
          className="custom-heading"
          titleClassName="custom-title"
          subtitleClassName="custom-subtitle"
        />
          <div className="box-grid">
            {data.map((product, index) => (
                <div key={index} className="iq-fancy-box iq-fancy-box-style-1">
                    <div className="iq-img-area">
                      <img
                        src={product.image}
                        className="img-fluid"
                        alt={product.title}
                      />
                    </div>
                  <div className="iq-fancy-box-content">
                    <div className="iq-fancy-details">
                      <h4 className="iq-fancy-title">{product.title}</h4>
                      <div className="special-content mb-3">
                        <p className="fancy-box-content">
                          {product.description}
                        </p>
                      </div>
                      <a href={product.link}>Read More </a>
                    </div>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductsPage;
