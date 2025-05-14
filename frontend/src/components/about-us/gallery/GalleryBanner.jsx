"use client"

import BannerwithBtn from "@/components/about-us/gallery/BannerwithBtn"
import SuccessStories from "./SuccessStories"

const GalleryBanner = () => {
  const image1 = "/gallery1.png"
  const titleFirst = "Transform Your Academic Future with Expert Guidance"
  const titleSecond =
    "Get personalized admission consulting from top education experts. 95% of our students get into their dream universities."
  const btnText = "Book a consultant"
  const assuranceList = [
    {
      id: 1,
      img: "/a1.png",
      des: "95% Acceptance Rate",
    },
    {
      id: 2,
      img: "/a2.png",
      des: "500+ Partner Universities",
    },
    {
      id: 3,
      img: "/a3.png",
      des: "10,000+ Success Stories",
    },
  ]

  // 👉 Highlight "Academic" (index 2) and "Future" (index 3)
  const highlightIndexes = [2, 3]

  return (
    <div>
      <BannerwithBtn
        image={image1}
        titleFirst={titleFirst}
        titleSecond={titleSecond}
        btnText={btnText}
        assuranceList={assuranceList}
        highlightIndexes={highlightIndexes} // ✅ Pass it here
      />
      <SuccessStories  />
    </div>
  )
}

export default GalleryBanner
