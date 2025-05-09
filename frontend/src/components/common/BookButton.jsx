import React from 'react'

const BookButton = ({btnText}) => {
  return (
    <div>
    <button
      type="button"
      className="bg-[#fb5607] text-white px-6 py-4 rounded hover:bg-transparent hover:text-[#fb5607] hover:rounded-none border border-[#fb5607] text-xl"
    >
      {btnText}
    </button>
  </div>
  )
}

export default BookButton
