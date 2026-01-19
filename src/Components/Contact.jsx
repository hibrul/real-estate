import React from 'react'
import {motion} from "framer-motion"
//import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <motion.div 
    initial = {{opaticy: 0, x:-200}}
      transition={{duration: 1}}
      whileInView={{opaticy: 1, x:0}}
      viewport={{once: true}} 

    className="container mx-auto px-6 md:px-20 lg:px-32 py-20">
      {/* Heading */}
      <h1 className="text-2xl sm:text-4xl font-bold text-center mb-4">
        Get In{" "}
        <span className="underline underline-offset-4 font-light">
          Touch
        </span>
      </h1>

      <p className="text-center text-gray-500 max-w-xl mx-auto mb-14">
        Have questions or want to work with us? We’d love to hear from you.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">Contact Information</h3>
            <p className="text-gray-600">
              Reach out to us anytime. Our team is always ready to assist you.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-100 rounded-full">
                📍
              </div>
              <p className="text-gray-700">
                123 Business Street, Dhaka, Bangladesh
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-100 rounded-full">
                📧
              </div>
              <p className="text-gray-700">
                contact@example.com
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-100 rounded-full">
                📞
              </div>
              <p className="text-gray-700">
                +88 0123456789
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className=" w-full py-3 rounded-lg hover:bg-orange-500 bg-gray-800 text-white px-5 
               shadow-md hover:shadow-xl transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
      
    </motion.div>
  )
}

export default Contact
