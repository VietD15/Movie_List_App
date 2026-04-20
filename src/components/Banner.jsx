import IcontStart from '../assets/rating.png'
import IconHalftStart from '../assets/rating-half.png'
import ImgTemp from '../assets/temp-1.jpeg'
import IcontPlay from '../assets/play-button.png'


import React from 'react'

const Banner = () => {
    return (
        <div className='w-full h-170 bg-banner bg-cente bg-no-repeat bg-cover relative'>
            <div className='absolute w-full h-full bg-black left-0 opacity-40'></div>
            <div className='w-full h-full flex items-center justify-center space-x-2 relative z-20'>
                <div className='flex flex-col px-10 space-y-5 items-baseline w-[50%]  '>
                    <p className='text-white bg-linear-to-r from-red-600 to-red-300 text-xl py-2 px-3'>TV Show</p>
                    <div className='flex flex-col space-y-2'>
                        <h2 className='text-white text-5xl font-bold'>Nghe nói em thích tôi</h2>
                        <div className='flex items-center space-x-3'>
                            <img src={IcontStart} alt="rating" className='w-8 h-8' />
                            <img src={IcontStart} alt="rating" className='w-8 h-8' />
                            <img src={IcontStart} alt="rating" className='w-8 h-8' />
                            <img src={IcontStart} alt="rating" className='w-8 h-8' />
                            <img src={IconHalftStart} alt="rating-half" className='w-8 h-8' />
                        </div>
                        <p className='text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque nobis nostrum eum a iste, at rerum! Error, voluptas ut ipsa perferendis eos, porro pariatur quis recusandae qui necessitatibus quia cupiditate ad rem maxime id obcaecati laborum inventore. Laborum, odit, debitis ratione incidunt quod dicta eum facere exercitationem suscipit minus est!</p>
                        <div className='flex items-center space-x-4'>
                            <button className='p-3 text-white bg-black font-bold text-sm'>Chi Tiết</button>
                            <button className='p-3 text-white bg-red-600 font-bold text-sm'>Xem Phim</button>
                        </div>
                    </div>
                </div>
                <div className='w-[50%] flex items-center justify-center'>
                    <div className='w-75 h-125 relative group cursor-pointer'>
                        <img src={ImgTemp} alt="temp" className='w-full h-full object-cover' />
                        <div className='w-full h-full absolute top-0 left-0 flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out'>
                            <img src={IcontPlay} alt="play" className='w-16 h-16 relative z-20' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner
