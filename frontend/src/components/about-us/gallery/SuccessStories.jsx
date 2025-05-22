import GalleryTitle from "@/components/common/GalleryTitle";
import SuccessStory1 from "./SuccessStory1";

const SuccessStories = () => {
  const title = "Success Stories Gallery";
  const description =
    "Witness the transformative journeys of our students through personalized education consulting. From admission successes to career achievements, each image captures the moments where expert guidance meets student potential.";
  const story = [
    {
      id: 1,
      title: "Study in Japan Seminar",
      description:
        "Information session about MEXT Scholarship and Japanese university admissions for Nepali students.",
      image: "/gallery2.png",
    },
    {
      id: 2,
      title: "Australia Study Visa Success",
      description:
        "Helping Arun Sharma secure admission and visa approval for Master's in IT at University of Melbourne.",
      image: "/gallery3.png",
    },
    {
      id: 3,
      title: "Canada Study Permit Success",
      description:
        "Celebrating Bijay Poudel's successful visa approval for Computer Science at University of Toronto.",
      image: "/gallery4.png",
    },
    {
      id: 4,
      title: "Pre-Departure Orientation",
      description:
        "Preparing our students for life and studies in Australia through comprehensive guidance.",
      image: "/gallery5.png",
    },
    {
      id: 5,
      title: "Career Guidance Session",
      description:
        "Helping students choose the right course and country for their career aspirations.",
      image: "/gallery6.png",
    },
  ];
  return (
    <div className="border-1 border-amber-600 pb-[6rem] md:pb-[10rem]">
      <GalleryTitle title={title} description={description} />
      <SuccessStory1 story={story} />
    </div>
  );
};

export default SuccessStories;
