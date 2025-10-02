import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, Menu, X } from 'lucide-react';
import { FaCaretDown } from 'react-icons/fa';
import { IoCartOutline } from 'react-icons/io5';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import { CgClose } from 'react-icons/cg';
import { useCart } from '../context/CartContext';

const Navbar = ({ location, getLocation, openDropdown, setOpenDropdown }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {cartItems} = useCart();

  const toggleDropdown = () => {
    setOpenDropdown(!openDropdown);
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  }

  const closeAllMenus = () => {
    setOpenDropdown(false);
    setMobileMenuOpen(false);
  }

  return (
    <div className='bg-white py-3 shadow-2xl relative'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 flex justify-between items-center'>
        {/* Logo and Mobile Menu Button */}
        <div className='flex gap-4 sm:gap-7 items-center'>
          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMobileMenu}
            className='lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors'
          >
            {mobileMenuOpen ? <X className='h-5 w-5' /> : <Menu className='h-5 w-5' />}
          </button>

          {/* Logo */}
          <Link to='/' onClick={closeAllMenus}>
            <h1 className='font-bold text-2xl sm:text-3xl'>
              <span className='text-red-500 font-serif'>S</span>tylish
            </h1>
          </Link>
          
          {/* Address Section - Desktop */}
          <div className='hidden lg:block relative'>
            <div className='flex gap-1 cursor-pointer text-gray-700 items-center' onClick={toggleDropdown}>
              <MapPin className='text-red-500 h-5 w-5' />
              <span className='font-semibold text-sm sm:text-base'>
                {location ? (
                  <span>
                    <p className='whitespace-nowrap'>{location.district}, {location.state}, {location.country}</p>
                  </span>
                ) : "Add Address"}
              </span>
              <FaCaretDown className='h-4 w-4 text-gray-700' />
            </div>
            
            {/* Dropdown Menu */}
            {openDropdown && (
              <div className='w-[280px] h-max shadow-2xl z-50 bg-white absolute top-12 left-0 border-2 p-5 border-gray-100 rounded-md'>
                <h1 className='font-semibold mb-4 text-xl flex justify-between items-center'>
                  Change Location 
                  <span onClick={toggleDropdown} className='cursor-pointer hover:bg-gray-100 p-1 rounded'>
                    <CgClose />
                  </span>
                </h1>
                <button 
                  className='bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer hover:bg-red-400 transition-colors w-full'
                  onClick={getLocation}
                >
                  Detect My Location
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className='hidden lg:flex gap-6 xl:gap-7 items-center'>
          <ul className='flex gap-6 xl:gap-7 items-center text-lg xl:text-xl font-semibold'>
            <li>
              <NavLink 
                to='/' 
                className={({ isActive }) => `${isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"} cursor-pointer pb-1 transition-all`}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to='/products' 
                className={({ isActive }) => `${isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"} cursor-pointer pb-1 transition-all`}
              >
                Products
              </NavLink>
            </li>
            <li>
              <NavLink 
                to='/about' 
                className={({ isActive }) => `${isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"} cursor-pointer pb-1 transition-all`}
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink 
                to='/contact' 
                className={({ isActive }) => `${isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"} cursor-pointer pb-1 transition-all`}
              >
                Contact
              </NavLink>
            </li>
          </ul>
          
          <Link to={'/cart'} className='relative'>
            <IoCartOutline className='h-6 w-6 xl:h-7 xl:w-7 text-gray-700' />
            <span className='bg-red-500 px-1.5 xl:px-2 rounded-full absolute -top-2 xl:-top-3 -right-2 xl:-right-3 text-white text-xs xl:text-sm'>{cartItems.length}</span>
          </Link>
          
          <div>
            <SignedOut>
              <SignInButton>
                <button className='bg-red-500 text-white px-3 xl:px-4 py-1.5 xl:py-2 rounded-md cursor-pointer hover:bg-red-400 transition-colors text-sm xl:text-base'>
                  Sign In
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </nav>

        {/* Mobile Right Section */}
        <div className='flex lg:hidden items-center gap-3 sm:gap-4'>
          <Link to={'/cart'} className='relative'>
            <IoCartOutline className='h-6 w-6 text-gray-700' />
            <span className='bg-red-500 px-1.5 rounded-full absolute -top-2 -right-2 text-white text-xs'>{cartItems.length}</span>
          </Link>
          
          <div>
            <SignedOut>
              <SignInButton>
                <button className='bg-red-500 text-white px-3 py-1.5 rounded-md cursor-pointer hover:bg-red-400 transition-colors text-sm'>
                  Sign In
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </div>
      </div>

      {/* Mobile Address Section */}
      <div className='lg:hidden border-t border-gray-200 mt-3 py-3 px-4 sm:px-6'>
        <div className='flex gap-2 cursor-pointer text-gray-700 items-center' onClick={toggleDropdown}>
          <MapPin className='text-red-500 h-5 w-5' />
          <span className='font-semibold text-sm sm:text-base flex-1'>
            {location ? (
              <span>
                <p>{location.district}, {location.state}, {location.country}</p>
              </span>
            ) : "Add Address"}
          </span>
          <FaCaretDown className='h-4 w-4 text-gray-700' />
        </div>
        
        {/* Mobile Dropdown Menu */}
        {openDropdown && (
          <div className='w-full h-max shadow-2xl z-50 bg-white absolute left-0 right-0 mt-2 border-2 p-5 border-gray-100 rounded-md mx-4 sm:mx-6'>
            <h1 className='font-semibold mb-4 text-xl flex justify-between items-center'>
              Change Location 
              <span onClick={toggleDropdown} className='cursor-pointer hover:bg-gray-100 p-1 rounded'>
                <CgClose />
              </span>
            </h1>
            <button 
              className='bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer hover:bg-red-400 transition-colors w-full'
              onClick={getLocation}
            >
              Detect My Location
            </button>
          </div>
        )}
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className='lg:hidden border-t border-gray-200 bg-white'>
          <nav className='flex flex-col py-4 px-4 sm:px-6'>
            <ul className='flex flex-col gap-4'>
              <li>
                <NavLink 
                  to='/' 
                  onClick={closeAllMenus}
                  className={({ isActive }) => `${isActive ? "border-l-4 border-red-500 text-red-500 bg-red-50" : "text-black"} cursor-pointer py-3 px-4 transition-all text-lg font-semibold`}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to='/products' 
                  onClick={closeAllMenus}
                  className={({ isActive }) => `${isActive ? "border-l-4 border-red-500 text-red-500 bg-red-50" : "text-black"} cursor-pointer py-3 px-4 transition-all text-lg font-semibold`}
                >
                  Products
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to='/about' 
                  onClick={closeAllMenus}
                  className={({ isActive }) => `${isActive ? "border-l-4 border-red-500 text-red-500 bg-red-50" : "text-black"} cursor-pointer py-3 px-4 transition-all text-lg font-semibold`}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to='/contact' 
                  onClick={closeAllMenus}
                  className={({ isActive }) => `${isActive ? "border-l-4 border-red-500 text-red-500 bg-red-50" : "text-black"} cursor-pointer py-3 px-4 transition-all text-lg font-semibold`}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}

export default Navbar;