import React from 'react'

const formatTitleFirst = (text, highlightIndexes = []) => {
  const highlights = Array.isArray(highlightIndexes) ? highlightIndexes : []
  return text.split(' ').map((word, index) => {
    const isHighlighted = highlights.includes(index)
    return (
      <span
        key={`${word}-${index}`}
        className={isHighlighted ? 'text-[#fb5607]' : 'text-[#284B63]'}
      >
        {word}{' '}
      </span>
    )
  })
}

const ContactandJoinComm = ({ title, highlightIndexes }) => {
  return (
    <div>
      <div className="main w-[549px] my-10">
        <h2 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-start not-italic'>
          {formatTitleFirst(title, highlightIndexes)}
        </h2>
      </div>
    </div>
  )
}

export default ContactandJoinComm
