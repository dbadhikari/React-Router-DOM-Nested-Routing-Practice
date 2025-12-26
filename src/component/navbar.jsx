import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const navbar = () => {
  return (
    <div className='flex  justify-between px-20 p-5 bg-blue-500 text-white '>
      <h1 className='text-3xl font-extrabold  '>Dipu Adhikari</h1>
       <div className=' flex gap-14 text-2xl font-semibold'>
        <NavLink to='/' className={({ isActive }) =>
            `hover:text-blue-200 ${isActive ? "text-green-300 " : ""}`
          }>Home</NavLink>
        <NavLink to='/contact' className={({ isActive }) =>
            `hover:text-blue-200 ${isActive ? "text-green-300 " : ""}`
          }>Contact</NavLink>
        <NavLink to='/product' className={({ isActive }) =>
            `hover:text-blue-200 ${isActive ? "text-green-300 " : ""}`
          }>Product</NavLink>
       </div>
    </div>
  )
}

export default navbar