import React from 'react'

const MidBanner = () => {
  const navigate = (url) => {
    window.location.href = url;
  } 
  return (
    <div className='bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] py-12 sm:py-16 md:py-20 lg:py-24'>
      <div className='relative max-w-7xl mx-auto rounded-none md:rounded-2xl pt-20 sm:pt-24 md:pt-28 bg-cover bg-center h-[400px] sm:h-[500px] md:h-[550px] lg:h-[600px]' 
         style={{
           backgroundImage: `url('https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
        <div className='absolute inset-0 bg-gradient-to-r from-[#0f0c29]/80 via-[#302b63]/70 to-[#24243e]/80 rounded-none md:rounded-2xl flex items-center justify-center'>
            <div className='text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto'>
                <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4 md:mb-5'>
                  Style That Defines You
                </h1>
                <p className='text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6 max-w-2xl mx-auto'>
                  Discover premium fashion wear with exclusive designs and unbeatable quality. 
                  Free shipping on all orders.
                </p>
                <button onClick={() => navigate("/products")} className='bg-gradient-to-r from-red-500 to-purple-600 hover:from-red-600 hover:to-purple-700 text-white font-semibold py-2 px-4 sm:py-2 sm:px-5 md:py-3 md:px-6 rounded-lg transition duration-300 text-sm sm:text-base'>
                  Shop Collection
                </button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default MidBanner