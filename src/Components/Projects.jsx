import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'
import {motion} from "framer-motion"

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsToShow, setCardsToShow] = useState(1)

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(4)   // ✅ desktop
      } else {
        setCardsToShow(1)   // ✅ mobile
      }
    }

    updateCardsToShow()
    window.addEventListener('resize', updateCardsToShow)
    return () => window.removeEventListener('resize', updateCardsToShow)
  }, [])

  const nextProject = () => {
    setCurrentIndex((prev) =>
      prev >= projectsData.length - cardsToShow ? 0 : prev + 1
    )
  }

  const prevProject = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? projectsData.length - cardsToShow : prev - 1
    )
  }

  return (
    <motion.div
    initial = {{opaticy: 0, y:100}}
      transition={{duration: 1.5}}
      whileInView={{opaticy: 1, y:0}}
      viewport={{once: true}}

     className='container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden' id='Project'>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>
        Projects{' '}
        <span className='underline underline-offset-4 font-light'>
          Completed
        </span>
      </h1>

      <p className='text-center text-gray-500 mb-8 max-w-80 mx-auto'>
        Crafting Spaces, Building Legacies - Explore Our Portfolio
      </p>

      {/* buttons */}
      <div className='flex justify-end items-center mb-8'>
        <button onClick={prevProject} className='p-3 bg-gray-200 rounded mr-2'>
          <img src={assets.left_arrow} alt='Previous' />
        </button>

        <button onClick={nextProject} className='p-3 bg-gray-200 rounded'>
          <img src={assets.right_arrow} alt='Next' />
        </button>
      </div>

      {/* slider */}
      <div className='overflow-hidden'>
        <div
          className='flex gap-8 transition-transform duration-500 ease-in-out'
          style={{
            transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`,
          }}
        >
          {projectsData.map((project, index) => (
            <div
              key={index}
              className='relative flex-shrink-0 w-full lg:w-1/4'
            >
              <img src={project.image} alt={project.title} className='w-full mb-14' />

              <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                <div className='bg-white w-3/4 px-4 py-2 shadow-md'>
                  <h2 className='text-xl font-semibold'>{project.title}</h2>
                  <p className='text-gray-500 text-sm'>
                    {project.price} | {project.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Projects
