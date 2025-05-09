import React from 'react'

// Helper to format words with highlight support
const formatTitleFirst = (text, highlightIndexes = []) => {
    const words = text.split(' ')
    return words.map((word, index) => {
      const isHighlighted = highlightIndexes.includes(index)
      return (
        <span
          key={index}
          className={isHighlighted ? 'text-[#fb5607]' : 'text-white'}
        >
          {word}{' '}
        </span>
      )
    })
  }


const TextandTitle = ({titleFirst,highlightIndexes,titleSecond}) => {
  return (
    
      <div className='space-y-4 md:space-y-6 max-w-xl sm:max-w-4xl'>
            <div className='border-l-4 border-[#fb5607] pl-5'>
              <h1 className='text-2xl sm:text-4xl lg:text-6xl font-bold leading-tight'>
                {formatTitleFirst(titleFirst, highlightIndexes)}
              </h1>
              <h3 className='text-sm sm:text-base md:text-xl font-normal text-[#fff] mt-2'>
                {titleSecond}
              </h3>
            </div>
          </div>
  )
}

export default TextandTitle
