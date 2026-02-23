import React from 'react'
import { FaArrowRight } from 'react-icons/fa'

const Blogcard = ({ image, title, description, author, price }) => {
    return (
        <>
            <div className='group'>
                <div className='overflow-hidden'>
                    <img src={image} alt=""
                        className='mx-auto w-[400px] h-[250px] w-full object-cover group-hover:scale-105 duration-300'
                    />
                    <div className='space-y-2 p-4 ml-6 bg-white  '>
                        <h1 className='line-clamp-1 text-2xl font-semibold'>{title}</h1>
                        <p className="line-clamp-4 text-gray-500 text-sm">{description}</p>
                        <p className='font-extrabold text-primary'>{price}</p>
                        <div className='flex justify-end pr-4 text-gray-500'>
                            <FaArrowRight className='group-hover:text-primary group-hover: translate-x-2 duration-300'/>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Blogcard