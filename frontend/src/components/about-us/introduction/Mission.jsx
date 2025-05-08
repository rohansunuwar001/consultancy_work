import PhotonPoints2 from '@/components/common/PhotonPoints2';
import TitleDesc from '@/components/common/TitleDesc';

const Mission = () => {
    const title = "Our Mission!";
  const description =
    "Our unique approach combines expertise, technology, and personalized care to deliver exceptional results.";
  const image = "/mission.png";
  const ptitle = [
    {
      id: `1`,
      title: "Empowering Global Education",
      ppoints:
        "We strive to make quality international education accessible to ambitious students worldwide, breaking down barriers and opening doors to transformative opportunities.",
      img: "/Empowering.png",
    },
    {
      id: `2`,
      title: "Personalized Guidance",
      ppoints:
        "Our commitment is to provide tailored support that recognizes each student's unique journey, aspirations, and potential, ensuring they make informed decisions about their educational future.",
      img: "/Guidance.png",
    },
    {
      id: `3`,
      title: "Fostering Success",
      ppoints:
        "Beyond admissions, we're dedicated to nurturing lifelong success through comprehensive support, cultural integration, and professional development opportunities.",
      img: "/success.png",
    },
    
  ];
  return (
    <div className='bg-[#f7f7f7]'>
      <TitleDesc title={title} description={description} />
      <PhotonPoints2 image={image} ptitle={ptitle} />
    </div>
  )
}

export default Mission
