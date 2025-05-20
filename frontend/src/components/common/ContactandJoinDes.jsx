import React from 'react'

const ContactandJoinDes = ({ description }) => {
  return (
    <div>
      <div className="main w-[549px] my-5">
        <div className="inner-des">
          <h4 className='text-base font-normal not-italic  '>
            {description}
          </h4>
        </div>
      </div>
    </div>
  )
}

export default ContactandJoinDes
