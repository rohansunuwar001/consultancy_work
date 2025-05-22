import fs from "fs";
import path from "path";
import BlogPostRenderer from "../_components/BlogPostRenderer";
import matter from "gray-matter";

export async function generateStaticParams() {
  console.log("-------------", __dirname);
  const markdownDirectory = path.join(process.cwd(), "src/app/blogs/_blogsmd");
  const filenames = fs.readdirSync(markdownDirectory);

  // Map filenames to slug objects
  // Each object in the array should match the dynamic segment name
  const slugs = filenames.map((filename) => ({
    blogId: filename.replace(/\.md$/, ""), // Remove .md extension to get the slug
  }));

  console.log("Generated static params (slugs):", slugs); // For debugging during build
  return slugs;
}

const BlogPage = async ({ params }) => {
  // Removed 'async function' from here, assuming it's already an async component
  // FIX: Do NOT await params. Access its properties directly.
  const { blogId } = params; // Correct way to access the slug

  // Read the specific Markdown file based on the numerical slug
  const markdownDirectory = path.join(process.cwd(), `src/app/blogs/_blogsmd`);
  const filePath = path.join(markdownDirectory, `${blogId}.md`); // Use blogId for file path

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
