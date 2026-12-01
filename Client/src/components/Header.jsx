import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const Header = () => {
  const {userData} = useContext(AppContext)
  return (
    <div className='flex flex-col items-center px-4 text-center text-gray-800 mt-16 '>
        <img src={assets.header_img} alt="" className='w-36 h-36 rounded-full mb-6'/>  
        <h1 className='flex item-center gap-2 text-xl sm:text-3xl pb-2'>Hey {userData!=false?userData.name: "Developers"} <img className='w-8 aspect-square' src={assets.hand_wave} alt="" /></h1> 
        <h2 className='text-3xl sm:text-5xl mb-4'>welcome to my app</h2> 
        <p className='max-w-md mb-6'>Lets start with a quick product tour </p> 
        <button className='border-2 border-solid border-gray-500 rounded-full p-2 hover:bg-gray-300 transition-all duration-500'  >Get started</button> 
      
    </div>
  )
}

export default Header
