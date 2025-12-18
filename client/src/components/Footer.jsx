import React from 'react'
import { assets, footer_data } from '../assets/assets'

const Footer = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24 x1:px-32 bg-primary/3'>
        <div className='flex flex-col md:flex-row justify-between gap-12 md:gap-8 py-12'>
            <div className='flex-1'>
                <img src={assets.logo} alt='logo' className='w-32 sm:w-44'/>
                <p className='max-w-[410px] mt-6 text-sm text-gray-500/80'> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ullam esse laborum minima sequi vel qui quae quidem repellendus earum aspernatur quas, aut est reiciendis magnam consectetur hic. Expedita, unde placeat.</p>
            </div>
      
            <div className='flex flex-wrap justify-between gap-8 flex-1 md:flex-1'>
                {footer_data.map((section,index)=>(
                    <div key={index} className='flex-1 min-w-[150px]'>
                        <h3 className='font-semibold text-base text-gray-900 mb-4'>{section.title}</h3>
                        <ul className='text-sm space-y-2'>
                            {section.links.map((link,i)=>(
                                <li key={i}>
                                    <a href='#' className='text-gray-500/80 hover:text-primary hover:underline transition'>{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
      
        <p className='py-4 text-center text-sm md:text-base text-gray-500/80 border-t border-gray-200'>
            Copyright 2025 @ Bloghub - All Right Reserved.
        </p>
    </div>
  )
}

export default Footer