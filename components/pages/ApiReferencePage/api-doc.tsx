import React from "react";
import { RedocStandalone } from "redoc";

const ApiDocs: React.FC<any> = ({ }) => {

  return (
    <>
      <section className="my-1 py-5">
        <RedocStandalone
          specUrl="http://petstore.swagger.io/v2/swagger.json"
          onLoaded={(error) => {
            if (!error) {
              console.log("Yay!");
            }
          }}
        />
      </section>
    </>
  );
};

export default ApiDocs;
