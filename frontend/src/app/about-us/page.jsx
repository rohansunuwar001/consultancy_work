import React from 'react'
import Intro from './_components/Intro'
import Story from './_components/Story'
import TitleDesc from '@/components/common/TitleDesc';




const AboutUs = () => {
  const title = "What Sets Us Apart!";
  const description = "Our unique approach combines expertise, technology, and personalized care to deliver exceptional results."
  return (
    <div>
      <Intro />
      <Story />
      <TitleDesc title={title} description={description} />
    </div>
  )
}

export default AboutUs
