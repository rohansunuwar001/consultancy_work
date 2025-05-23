// src/app/blogs/[blogId]/page.jsx

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import BlogPostRenderer from "../_components/BlogPostRenderer";

// ✅ Server Component — runs only on the server
const BlogPage = async ({ params }) => {
  const { blogId } = await params;
  console.log("------------", __dirname, "------------");

  const markdownDirectory = path.join(process.cwd(), "src/app/blogs/_blogsmd");
  const filePath = path.join(markdownDirectory, `${blogId}.md`);

  let markdownContent = "";
  try {
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { content } = matter(fileContents);
    markdownContent = content;
  } catch (error) {
    console.error(`Error reading markdown file for slug ${blogId}:`, error);
    markdownContent = `# Error: Blog post not found!\n\n_Could not find content for "${blogId}.md"._`;
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <BlogPostRenderer markdownContent={markdownContent} />
    </div>
  );
};

export default BlogPage;
