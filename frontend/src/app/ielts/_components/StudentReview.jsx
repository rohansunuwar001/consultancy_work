import TitleDesc from "@/components/common/TitleDesc";
import StudentReviewCard from "./StudentReviewCard";
import review from "./../../data/ilets/studentReview";

function StudentReview() {
  return (
    <div className="bg-background h-full p-4">
      <TitleDesc
        title="What Our Students Have to Say!"
        description="Real Students, Real Journeys to Success"
      />
      <div className="grid grid-cols-1 grid-rows-1 gap-4 sm:px-20 md:grid-cols-3 md:grid-rows-1">
        {review.map((item, index) => {
          return (
            <StudentReviewCard
              key={index}
              image={item.photo}
              alt="student"
              name={item.name}
              score={item.score}
              reviews={item.review}
            />
          );
        })}
      </div>
    </div>
  );
}

export default StudentReview;
