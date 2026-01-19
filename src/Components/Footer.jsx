import React from 'react'
import { assets } from '../assets/assets'
import {motion} from "framer-motion"

const Footer = () => {
  return (
    <motion.footer 
    initial = {{opaticy: 0, x:200}}
      transition={{duration: 1}}
      whileInView={{opaticy: 1, x:0}}
      viewport={{once: true}} 

    className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 md:px-20 lg:px-32 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Logo & About */}
          <div>
            <img
              src={assets.logo_dark}
              alt="Logo"
              className="w-36 mb-4"
            />
            <p className="text-sm leading-relaxed">
              We help you find the perfect property with trust, transparency,
              and expert guidance.
            </p>
          </div>

          {/* Quick Links */}
          <motion.div
          initial = {{opaticy: 0, y:100}}
          transition={{duration: 1.5}}
          whileInView={{opaticy: 1, y:0}}
          viewport={{once: true}}
          >
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer" id='Header'>Home</li>
              <li className="hover:text-white cursor-pointer" id='Project'>Projects</li>
              <li className="hover:text-white cursor-pointer" id='Testimonails'>Testimonials</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
          initial = {{opaticy: 0, y:100}}
          transition={{duration: 1.5}}
          whileInView={{opaticy: 1, y:0}}
          viewport={{once: true}}       
          >
            <h3 className="text-lg font-semibold text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Buy Property</li>
              <li className="hover:text-white cursor-pointer">Sell Property</li>
              <li className="hover:text-white cursor-pointer">Rent Property</li>
              <li className="hover:text-white cursor-pointer">Consultation</li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
          initial = {{opaticy: 0, y:100}}
          transition={{duration: 1.5}}
          whileInView={{opaticy: 1, y:0}}
          viewport={{once: true}} 
          >
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-sm">
              <li>📍 123 Business Street, Dhaka, Bangladesh</li>
              <li>📧 contact@example.com</li>
              <li>📞 +88 0123456789</li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm">
          © {new Date().getFullYear()} Your Company Name. All rights reserved.
        </div>
      </div>
    </motion.footer>
  )
}

export default Footer
