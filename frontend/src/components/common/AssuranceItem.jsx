import React from 'react'

const AssuranceActual = ({ img, des }) => (
  <div className='flex items-center gap-2'>
    <img src={img} alt={des} className='w-6 h-6 sm:w-7 sm:h-7' />
    <p className='text-xs sm:text-sm text-white'>{des}</p>
  </div>
)

const AssuranceItem = ({ assuranceList }) => {
  return (
    <div className='flex flex-wrap items-center gap-4 mt-4'>
      {assuranceList.map((item, index) => (
        <AssuranceActual key={index} img={item.img} des={item.des} />
      ))}
    </div>
  )
}

export default AssuranceItem
