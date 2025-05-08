import LinkedJourney from '@/components/common/LinkedJourney'
import TitleDesc from '@/components/common/TitleDesc'
import React from 'react'

const Journey = () => {
    const title = "Your Journey with UniverQuest"
    const description = "Follow our simple process to begin your educational journey"
    const linkedjourney = [
      {
        id: `1`,
        title: "Free Consultation",
        description: "Book a session to discuss your goals and aspirations",
        img: "/journey1.png",
        line:'/line.png'
      },
      {
        id: `2`,
        title: "Personalized Plan",
        description: "Receive a customized roadmap based on your profile",
        img: "/journey2.png",
        line:'/line.png'
      },
      {
        id: `3`,
        title: "Application Process",
        description: "We handle your applications and expert guidance",
        img: "/journey3.png",
        line:'/line.png'
      },
      {
        id: `4`,
        title: "Journey Begins",
        description: "Start your educational adventure with confidence",
        img: "/journey4.png",
      }
    ]

  return (
    <div className='bg-[#f7f7f7]'>
      <TitleDesc title={title}
      description={description} />
      <LinkedJourney linkedjourney={linkedjourney} />
    </div>
  )
}

export default Journey
