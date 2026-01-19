import React from 'react'
import { assets } from './../assets/assets';
import {motion} from "framer-motion"

const About = () => {
  return (
    <motion.div
    initial = {{opaticy: 0, x:200}}
      transition={{duration: 1}}
      whileInView={{opaticy: 1, x:0}}
      viewport={{once: true}} 
    className='flex flex-col items-center justify-center container p-14 mx-auto md:px-20 lg:px-32 w-full overflow-hidden' id='About'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2'>About 
            <span className='underline underline-offset-4 decoration-1 under font-light'>Our Brand</span>
        </h1>
        <p className='text-gray-500 max-w-80 mb-8 text-center'><span>Passinated About Properties, Dedicated to Your Vission</span></p>
        <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
          <img src={assets.brand_img} alt="" className='w-full sm:w-1/2 max-w-lg' />
          <div className='flex flex-col items-center md:items-start mt-10 text-gray-600'>
            <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
              <div>
                <p className='text-4xl font-medium text-gray-800'>10+</p>
                <p>Year of Excellence</p>
              </div>
              <div>
                <p className='text-4xl font-medium text-gray-800'>10+</p>
                <p>Projects completed</p>
              </div>
              <div>
                <p className='text-4xl font-medium text-gray-800'>10+</p>
                <p>Mn. Sq. Ft. Delivered</p>
              </div>
              <div>
                <p className='text-4xl font-medium text-gray-800'>10+</p>
                <p>Ongoing Projects</p>
              </div>
            </div>
            <p className='my-10 max-w-lg'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam vitae expedita rerum tenetur nam nesciunt facilis dolores cum, sapiente officiis tempore blanditiis excepturi! Voluptate quos id quibusdam omnis libero ducimus, fugit dolore laborum? Reiciendis debitis numquam soluta qui velit dolore cumque, vero aperiam optio deserunt! Odit eligendi quae aspernatur provident.

            </p>
            <button className='bg-blue-600 text-white px-8 py-2 rounded'>Learn More..</button>
          </div>
        </div>
    </motion.div>
  )
}

export default About
