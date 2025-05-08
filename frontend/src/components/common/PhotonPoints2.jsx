import Image from 'next/image'
import React from 'react'

const PhotonPoints2 = ({image, ptitle}) => {
  return (
    <div>
      <div className="main-container flex flex-col lg:flex-row items-center justify-center gap-30 p-4 ">
        
        <div className="second">
            {ptitle.map((item)=>(
                <div key={item.id} className="flex flex-row items-start gap-8 p-4 m-4 ">
                    <img src={item.img} alt={item.title} className="w-16 h-16 rounded-full mt-2" />
                    <div className="text-area flex flex-col items-start justify-start text-start w-[295px] md:w-[450px]">
                    <h3 className="text-3xl font-bold">{item.title}</h3>
                    <p className="text-gray-600">{item.ppoints}</p>
                    </div>
                </div>
            ))}
        </div>
        <div className="first">
            <Image src={image} alt="apart" width={1000} height={500} className="w-full h-[400px] lg:h-[500px] 2xl:h-[520px] object-cover rounded-lg " />
        </div>
      </div>
    </div>
  )
}

export default PhotonPoints2
