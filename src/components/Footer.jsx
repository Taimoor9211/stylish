import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaPinterest, FaTwitterSquare } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-gray-200 py-8 sm:py-10 lg:py-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 xl:gap-8'>
          {/* Info Section */}
          <div className='text-center sm:text-left'>
            <Link to='/'>
              <h1 className='text-red-500 text-xl sm:text-2xl font-bold'>Stylish</h1>
            </Link>
            <p className='mt-2 text-xs sm:text-sm'>Enhance your personality with modern clothing and present yourself in the best style!</p>
            <p className='mt-2 text-xs sm:text-sm'>123 Clothings Street, Sargodha, Pakistan</p>
            <p className='text-xs sm:text-sm'>Email: support@stylish.com</p>
            <p className='text-xs sm:text-sm'>Phone: (123) 456-7890</p>
          </div>
          
          {/* Customer Service Links */}
          <div className='text-center sm:text-left'>
            <h3 className='text-lg sm:text-xl font-semibold'>Customer Service</h3>
            <ul className='mt-2 text-xs sm:text-sm space-y-1 sm:space-y-2'>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/shipping">Shipping & Returns</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/track-order">Order Tracking</Link></li>
              <li><Link to="/size-guide">Size Guide</Link></li>
            </ul>
          </div>
          
          {/* Social Media Links */}
          <div className='text-center sm:text-left'>
            <h3 className='text-lg sm:text-xl font-semibold'>Follow Us</h3>
            <div className='flex justify-center sm:justify-start space-x-3 sm:space-x-4 mt-2'>
              <FaFacebook className='h-5 w-5 sm:h-6 sm:w-6 hover:text-red-500 transition-colors cursor-pointer'/>
              <FaInstagram className='h-5 w-5 sm:h-6 sm:w-6 hover:text-red-500 transition-colors cursor-pointer'/>
              <FaTwitterSquare className='h-5 w-5 sm:h-6 sm:w-6 hover:text-red-500 transition-colors cursor-pointer'/>
              <FaPinterest className='h-5 w-5 sm:h-6 sm:w-6 hover:text-red-500 transition-colors cursor-pointer'/>
            </div>
          </div>
          
          {/* Newsletter Subscription */}
          <div className='text-center sm:text-left'>
            <h3 className='text-lg sm:text-xl font-semibold'>Stay in the Loop</h3>
            <p className='mt-2 text-xs sm:text-sm'>Subscribe to get special offers, free giveaways, and more!</p>
            <form action="" className='mt-3 sm:mt-4 flex max-w-xs mx-auto sm:mx-0'>
              <input 
                type="email" 
                placeholder='Your email address'
                className='w-full p-2 rounded-l-md text-gray-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-gray-500'
              />
              <button type='submit' className='bg-red-600 text-white px-3 sm:px-4 rounded-r-md hover:bg-red-700 transition-colors text-xs sm:text-sm whitespace-nowrap'>
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className='mt-6 sm:mt-8 border-t border-gray-700 pt-4 sm:pt-6 text-center text-xs sm:text-sm'>
          <p>&copy; {new Date().getFullYear()} <span className='text-red-500'>Stylish</span>. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;