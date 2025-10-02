import React from 'react'
import { Truck, Lock, RotateCcw, Clock } from 'lucide-react'

const features = [
    {icon: Truck, text: 'Free Shipping', subtext: 'On orders over $100'},
    {icon: Lock, text: 'Secure Payment', subtext: '100% protected payments'},
    {icon: RotateCcw, text: 'Easy Returns', subtext: '30-day return policy'},
    {icon: Clock, text: '24/7 Support', subtext: 'Dedicated customer service'},
]

const Features = () => {
  return (
    <div className='bg-white py-12 sm:py-16 lg:py-20 border-y border-gray-200'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 xl:gap-8'>
            {features.map((feature, index) => {
               return (
                 <div 
                   key={index} 
                   className='group flex flex-col items-center text-center p-6 rounded-xl bg-white hover:bg-gray-50 border border-gray-100 hover:border-red-200 transition-all duration-300 hover:shadow-lg'
                 >
                    <div className='flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-red-500 to-purple-600 rounded-full group-hover:scale-110 transition-transform duration-300 mb-4'>
                      <feature.icon className='h-6 w-6 sm:h-7 sm:w-7 text-white' aria-hidden="true" />
                    </div>
                    <div className='flex-1'>
                        <h3 className='text-lg sm:text-xl font-semibold text-gray-900 mb-2 group-hover:text-red-600 transition-colors'>{feature.text}</h3>
                        <p className='text-sm sm:text-base text-gray-600 leading-relaxed'>{feature.subtext}</p>
                    </div>
                </div>
               )
            })}
        </div>
      </div>
    </div>
  )
}

export default Features