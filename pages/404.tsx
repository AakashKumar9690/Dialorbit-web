import React from "react";
import CoreLayout from "@/components/layout/layouts/CoreLayout";
import Breadcrumb from "@/components/Breadcrumb";
import breadcrumbData from "@/data/breadcrumb.json";
import Link from "next/link";

const Empty: React.FC = () => {
  return (
    <>
      <CoreLayout>
        <Breadcrumb data={breadcrumbData.empty}/>
        <div className="section py-5 text-center">
          <Link className="btn btn-primary" href="/">Back Home Page</Link>
        </div>
      </CoreLayout>
    </>
  );
};

export default Empty;
