"use client"

import Apart from "@/components/about-us/introduction/Apart"
import Impact from "@/components/about-us/introduction/Impact"
import Intro from "@/components/about-us/introduction/Intro"
import Journey from "@/components/about-us/introduction/Journey"
import Mission from "@/components/about-us/introduction/Mission"
import Story from "@/components/about-us/introduction/Story"

const Introduction = () => {
  return (
    <div>
      <Intro />
      <Story />
      <Apart />
      <Mission />
      <Impact />
      <Journey />
    </div>
  )
}

export default Introduction
