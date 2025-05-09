import React from 'react'
import BookButton from '../../common/BookButton'
import TextandTitle from '../../common/TextandTitle'
import AssuranceItem from '../../common/AssuranceItem'




const BannerwithBtn = ({
  image,
  titleFirst,
  titleSecond,
  btnText,
  assuranceList = [],
  highlightIndexes = []
}) => {
  return (
    <div className='bg-[#f7f7f7] pb-10'>
      <div
        className='bg-cover bg-no-repeat bg-center h-[420px] lg:h-[520px] 2xl:h-[600px]'
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className='max-w-screen-2xl w-full px-4 mx-auto h-full flex flex-col justify-center gap-6 md:gap-10 py-6'>
          {/* Text Section */}
          <TextandTitle titleFirst={titleFirst} titleSecond={titleSecond} highlightIndexes={highlightIndexes} />

          {/* Button */}
          <BookButton btnText={btnText} />

          {/* Assurance Items */}
          <AssuranceItem assuranceList={assuranceList} />
        </div>
      </div>
    </div>
  )
}

export default BannerwithBtn
