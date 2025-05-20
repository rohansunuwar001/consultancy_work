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
<div className='w-full'>

<div className="w-full xl:w-[550px] my-6">
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-start leading-snug">
        {formatTitleFirst(title, highlightIndexes)}
      </h2>
</div>
    </div>
  )
}

export default ContactandJoinComm
