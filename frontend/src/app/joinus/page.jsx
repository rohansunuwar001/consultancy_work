
import dynamic from 'next/dynamic'
import React from 'react'
import Loading from '../loading'


const JoinUsPage = dynamic( () => import("@/components/joinus/JoinUsContent")
 ,{
  loading: () => <Loading />
 })


const JoinUs = () => {
  return (
    <div>
      <JoinUsPage />
    </div>
  )
}

export default JoinUs
