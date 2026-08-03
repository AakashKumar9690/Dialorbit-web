import React, { useEffect } from "react";
import "animate.css";
import CustomHeading from "@/components/Elements/CustomHeading";

interface Product {
  id: number;
  title: string;
  description: string;
  image: string;
  btntext:string
  btnlink:string
}

interface ProductsProps {
  data: Product[];
}

const Products: React.FC<ProductsProps> = ({ data }) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      <section className="wow fadeInUp" data-wow-duration="0.6s">
        <div className="container">
        <CustomHeading
            title="Our"
            titleSpan="Products"
            subtitle="The complete toolbox for customer engagement"
            className="custom-heading pb-3"
            titleClassName="custom-title"
            subtitleClassName="custom-subtitle"
          />
          <div className="grid-box">
            {data.map((product) => (
              <div key={product.id} className="product-new">
                <div className="icon-box-img">
                  <img
                    src={product.image}
                    className="img-fluid"
                    alt={product.title}
                  />
                </div>
                <div className="icon-box-content">
                  <h5 className="icon-box-title">{product.title}</h5>
                  <p className="icon-box-desc">{product.description}</p>
                </div>
                <div className="product-btn">
                <a href={product.btnlink} className="btn">{product.btntext}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;
