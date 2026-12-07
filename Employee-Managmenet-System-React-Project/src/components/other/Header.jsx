import React from 'react'

const Header = () => {
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>Hello <br/><span className='text-3xl font-bold'>Akshay
      <span class="inline-block origin-[70%_70%] hover:animate-wave cursor-pointer text-4xl">👋</span>
      </span></h1>
      
      <button className='text-lg text-white font-bold bg-red-600 px-5 py-2 rounded-xl hover:bg-red-700 active:scale-105'>Log Out</button>
    </div>
  )
}

export default Header
