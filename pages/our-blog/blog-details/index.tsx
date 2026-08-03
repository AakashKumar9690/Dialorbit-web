import React from "react";
import breadcrumbData from "@/data/breadcrumb.json";
import BlogDetails from "@/components/pages/Blog/BlogDetails";
import blogdata from "@/data/blog.json";
import BlogLayout from "@/components/layout/layouts/BlogLayout";

const BlogDetail: React.FC = () => {
  return (
    <>
      <BlogLayout breadcrumbData={breadcrumbData.blogdetails}>
        <BlogDetails data={blogdata.blogDetails} />
      </BlogLayout>
    </>
  );
};

export default BlogDetail;
