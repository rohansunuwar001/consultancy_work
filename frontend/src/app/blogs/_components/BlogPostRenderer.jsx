import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Outfit } from "next/font/google";
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const BlogPostRenderer = ({ markdownContent }) => {
  if (!markdownContent) {
    return (
      <div className="py-10 text-center text-gray-500">
        Loading blog post...
      </div>
    );
  }

  return (
    <main className={`container mx-auto px-4 pt-8 pb-30 ${outfit.className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ node, ...props }) => (
            <h1
              className="border-primary mb-4 border-l-4 pl-2 text-4xl font-bold text-gray-800"
              {...props}
            />
          ),
          h2: ({ node, ...props }) => (
            <h2
              className="text-primary mt-6 mb-3 text-3xl font-semibold"
              {...props}
            />
          ),
          h3: ({ node, ...props }) => (
            <h3
              className="mt-5 mb-2 text-2xl font-semibold text-orange-500"
              {...props}
            />
          ),
          p: ({ node, ...props }) => (
            <p className="mb-4 leading-relaxed text-gray-700" {...props} />
          ),
          ul: ({ node, ...props }) => (
            <ul className="mb-4 list-disc pl-5 text-gray-700" {...props} />
          ),
          li: ({ node, ...props }) => <li className="mb-1" {...props} />,
          a: ({ node, ...props }) => (
            <a className="text-primary hover:underline" {...props} />
          ),
          img: ({ node, ...props }) => (
            <img
              className="mb-6 h-auto w-full rounded-lg shadow-md"
              {...props}
            />
          ),
          blockquote: ({ node, ...props }) => (
            <blockquote
              className="mb-6 rounded-md border-l-4 border-orange-500 bg-gray-50 py-2 pl-4 text-gray-600 italic"
              {...props}
            />
          ),
          hr: ({ node, ...props }) => (
            <hr className="my-8 border-gray-300" {...props} />
          ),
          strong: ({ node, ...props }) => (
            <strong className="font-bold" {...props} />
          ),
          em: ({ node, ...props }) => <em className="italic" {...props} />,
        }}
      >
        {markdownContent}
      </ReactMarkdown>
    </main>
  );
};

export default BlogPostRenderer;
