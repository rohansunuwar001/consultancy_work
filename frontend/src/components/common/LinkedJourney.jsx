import React from 'react'

const LinkedJourney = ({ linkedjourney }) => {
  return (
    <div className='w-full px-4 py-8'>
      <div className='flex flex-col items-center justify-center p-8'>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center'>
          {linkedjourney.map((item,index) => (
            <div
              key={item.id}
              className='relative flex flex-row items-center text-center'
            >
              <div className='inner flex flex-col items-center text-center gap-4 p-6 max-w-xs transition-transform sm:hover:scale-100 hover:scale-105'>
                <img
                  src={item.img}
                  alt={item.title}
                  className='w-24 h-24 rounded-full object-cover'
                />
                <div className='flex flex-col items-center'>
                  <h3 className='font-bold text-lg'>{item.title}</h3>
                  <p className='text-sm text-[#828282] opacity-70 mt-1'>
                    {item.description}
                  </p>
                </div>
              </div>
              {index < 3 && (
                <div className=' hidden 2xl:block inner-img absolute top-0 -right-36'>
                  <img
                    src={item.line}
                    alt=''
                    className='object-contain w-64 h-35'
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LinkedJourney
