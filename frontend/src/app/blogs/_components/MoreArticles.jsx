import TitleDesc from "@/components/common/TitleDesc";
import totalBlogs from "@/app/data/blogs/totalBlogs";
import BlogCard from "./BlogCard";

function MoreArticles() {
  return (
    <div className="px-2 pb-20 sm:px-15 sm:pb-40">
      <TitleDesc title="More Articles" />
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:p-2 md:grid-cols-3">
        {totalBlogs.map((item, index) => {
          return (
            <BlogCard
              key={index}
              image={item.image}
              alt={item.alt}
              title={item.title}
              description={item.description}
              date={item.date}
              readTime={item.readTime}
              className={item.className}
              id={item.id}
            />
          );
        })}
      </div>
    </div>
  );
}

export default MoreArticles;
