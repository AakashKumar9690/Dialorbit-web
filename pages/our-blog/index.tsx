import React from "react";
import blogdata from "@/data/blog.json";
import breadcrumbData from "@/data/breadcrumb.json";
import Blog from "@/components/pages/Blog";
import BlogLayout from "@/components/layout/layouts/BlogLayout";

const OurBlog: React.FC = () => {
  return (
    <>
      <BlogLayout breadcrumbData={breadcrumbData.blog} >
        <Blog data={blogdata.blog} />
      </BlogLayout>
    </>
  );
};

export default OurBlog;
