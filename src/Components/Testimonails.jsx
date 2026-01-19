import React, { useEffect, useState } from 'react'
import { assets, testimonialsData } from '../assets/assets'
import {motion} from "framer-motion"

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsToShow, setCardsToShow] = useState(1)

  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(3) // ✅ desktop = 3
      } else {
        setCardsToShow(1) // ✅ mobile = 1
      }
    }

    updateCards()
    window.addEventListener('resize', updateCards)
    return () => window.removeEventListener('resize', updateCards)
  }, [])

  const next = () => {
    setCurrentIndex((prev) =>
      prev >= testimonialsData.length - cardsToShow ? 0 : prev + 1
    )
  }

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonialsData.length - cardsToShow : prev - 1
    )
  }

  return (
    <motion.div 
    initial = {{opaticy: 0, x:200}}
          transition={{duration: 1.5}}
          whileInView={{opaticy: 1, x:0}}
          viewport={{once: true}} 
    className="container mx-auto px-6 md:px-20 lg:px-32 py-20 overflow-hidden" id='Testimonials'>
      {/* Heading */}
      <h1 className="text-2xl sm:text-4xl font-bold text-center mb-4">
        What Our{" "}
        <span className="underline underline-offset-4 font-light">
          Clients Say
        </span>
      </h1>

      <p className="text-center text-gray-500 mb-12">
        Trusted by people across the world
      </p>

      {/* Buttons */}
      <div className="flex justify-end mb-6 gap-3">
        <button onClick={prev} className="p-3 bg-gray-100 rounded">
          <img src={assets.left_arrow} alt="Prev" />
        </button>
        <button onClick={next} className="p-3 bg-gray-100 rounded">
          <img src={assets.right_arrow} alt="Next" />
        </button>
      </div>

      {/* Slider */}
      <div className="overflow-hidden">
        <div
          className="flex gap-6 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`,
          }}
        >
          {testimonialsData.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 flex-shrink-0 w-full lg:w-1/3 text-center"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-16 h-16 rounded-full mx-auto mb-4"
              />

              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{item.title}</p>

              {/* Stars */}
              <div className="flex justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    src={assets.star_icon}
                    className={`w-4 h-4 ${
                      i < item.rating ? 'opacity-100' : 'opacity-30'
                    }`}
                    alt="star"
                  />
                ))}
              </div>

              <p className="text-gray-600 text-sm italic">
                “{item.text}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Testimonials
