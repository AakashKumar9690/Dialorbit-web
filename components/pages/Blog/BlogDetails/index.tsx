import Link from "next/link";
import React, { useEffect } from "react";
import { FaCalendar, FaSearch } from "react-icons/fa";

interface BlogDetailsProps {
  data: {
    image: string;
    category: string;
    date: string;
    content: string[];
    sidebar: {
      recentPosts: string[];
      recentComments: { author: string; comment: string }[];
      archives: string[];
      categories: string[];
      meta: string[];
    };
  };
}

const BlogDetails: React.FC<BlogDetailsProps> = ({ data }) => {
  const { image, category, date, content, sidebar } = data || {
    image: "",
    category: "",
    date: "",
    content: [],
    sidebar: {
      recentPosts: [],
      recentComments: [],
      archives: [],
      categories: [],
      meta: [],
    },
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <div className="iq-blog-section overview-block-ptb bg-light">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-sm-12 mt-lg-0 mt-5">
            <article
              id="post-218"
              className="post-218 post type-post status-publish format-standard has-post-thumbnail hentry category-marketing"
            >
              <div className="iq-blog-box">
                <div className="iq-blog-image clearfix">
                  <img src={image} className="img-fluid" alt="Blog Detail" />
                  <ul className="iq-blogtag">
                    <li>
                      <Link href="/">{category}</Link>
                    </li>
                  </ul>
                </div>
                <div className="iq-blog-detail">
                  <div className="iq-blog-meta">
                    <ul className="iq-postdate">
                      <li className="list-inline-item">
                        <FaCalendar className="mr-2" />
                        <span className="screen-reader-text">Posted on</span>
                        <Link href="/" rel="bookmark">
                          <time
                            className="entry-date published updated"
                            dateTime={date}
                          >
                            {date}
                          </time>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="blog-content">
                    {content.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
              <div id="comments" className="comments-area">
                <div id="respond" className="comment-respond">
                  <h3 id="reply-title" className="comment-reply-title">
                    Leave a Reply
                    <small>
                      <Link
                        rel="nofollow"
                        id="cancel-comment-reply-link"
                        href="/"
                        style={{ display: "none" }}
                      >
                        Cancel reply
                      </Link>
                    </small>
                  </h3>
                  <form
                    action=""
                    method="post"
                    id="commentform"
                    className="comment-form"
                    noValidate
                  >
                    <p className="comment-notes">
                      <span id="email-notes">
                        Your email address will not be published.
                      </span>
                      Required fields are marked
                      <span className="required">*</span>
                    </p>
                    <p className="comment-form-comment">
                      <label htmlFor="comment">Comment</label>
                      <textarea
                        id="comment"
                        name="comment"
                        cols={45}
                        rows={8}
                        maxLength={65525}
                        required
                      ></textarea>
                    </p>
                    <p className="comment-form-author">
                      <label htmlFor="author">
                        Name <span className="required">*</span>
                      </label>
                      <input
                        id="author"
                        name="author"
                        type="text"
                        value=""
                        size={30}
                        maxLength={245}
                        required
                      />
                    </p>
                    <p className="comment-form-email">
                      <label htmlFor="email">
                        Email <span className="required">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value=""
                        size={30}
                        maxLength={100}
                        aria-describedby="email-notes"
                        required
                      />
                    </p>
                    <p className="comment-form-url">
                      <label htmlFor="url">Website</label>
                      <input
                        id="url"
                        name="url"
                        type="url"
                        value=""
                        size={30}
                        maxLength={200}
                      />
                    </p>
                    <p className="comment-form-cookies-consent">
                      <input
                        id="wp-comment-cookies-consent"
                        name="wp-comment-cookies-consent"
                        type="checkbox"
                        value="yes"
                      />
                      <label htmlFor="wp-comment-cookies-consent">
                        Save my name, email, and website in this browser for the
                        next time I comment.
                      </label>
                    </p>
                    <p className="form-submit">
                      <input
                        name="submit"
                        type="submit"
                        id="submit"
                        className="submit"
                        value="Post Comment"
                      />
                      <input
                        type="hidden"
                        name="comment_post_ID"
                        value="218"
                        id="comment_post_ID"
                      />
                      <input
                        type="hidden"
                        name="comment_parent"
                        id="comment_parent"
                        value="0"
                      />
                    </p>
                  </form>
                </div>
              </div>
            </article>
          </div>

          <div className="col-lg-4 col-sm-12 mt-lg-0 mt-5">
            <aside
              id="secondary"
              className="widget-area"
              aria-label="Blog Sidebar"
            >
              <div id="search-2" className="widget widget_search">
                <form
                  method="get"
                  className="search-form"
                  action="https://iqonic.design/wp-themes/qloud/demo-3/"
                >
                  <label htmlFor="search-form-5e875eae921cb">
                    <span className="screen-reader-text">Search for:</span>
                  </label>
                  <input
                    type="search"
                    id="search-form-5e875eae921cb"
                    className="search-field"
                    placeholder="Search &hellip;"
                    value=""
                    name="s"
                  />
                  <button type="submit" className="search-submit">
                    <FaSearch />
                    <span className="screen-reader-text">Search</span>
                  </button>
                </form>
              </div>
              <div id="recent-posts-2" className="widget widget_recent_entries">
                <h2 className="widget-title">Recent Posts</h2>
                <ul>
                  {sidebar.recentPosts.map((post, index) => (
                    <li key={index}>
                      <Link href="/">{post}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                id="recent-comments-2"
                className="widget widget_recent_comments"
              >
                <h2 className="widget-title">Recent Comments</h2>
                <ul id="recentcomments">
                  {sidebar.recentComments.map((comment, index) => (
                    <li key={index} className="recentcomments">
                      <span className="comment-author-link">
                        <Link href="#" rel="external nofollow ugc" className="url">
                          {comment.author}
                        </Link>
                      </span>
                      on <Link href="/">{comment.comment}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div id="archives-2" className="widget widget_archive">
                <h2 className="widget-title">Archives</h2>
                <ul>
                  {sidebar.archives.map((archive, index) => (
                    <li key={index}>
                      <Link href="#">{archive}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div id="categories-2" className="widget widget_categories">
                <h2 className="widget-title">Categories</h2>
                <ul>
                  {sidebar.categories.map((category, index) => (
                    <li key={index} className="cat-item cat-item-2">
                      <Link href="javascript:void(0)">{category}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div id="meta-2" className="widget widget_meta">
                <h2 className="widget-title">Meta</h2>
                <ul>
                  {sidebar.meta.map((meta, index) => (
                    <li key={index}>
                      <Link href="javascript:void(0)">{meta}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
