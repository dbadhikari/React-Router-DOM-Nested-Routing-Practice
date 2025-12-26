import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const product = () => {
  return (
    <div>
    <div className='flex gap-10 justify-center bg-gray-600 text-white'>
      <NavLink to='/product/man' className={({ isActive }) =>
            `text-2xl ${isActive ? "text-gray-400 " : ""}`
          }>Man</NavLink>
      <NavLink to='/product/women' className={({ isActive }) =>
            `text-2xl ${isActive ? "text-gray-400 " : ""}`
          }>Woman</NavLink>
      <NavLink to='/product/kids' className={({ isActive }) =>
            `text-2xl ${isActive ? "text-gray-400 " : ""}`
          }>Kids</NavLink>
       
    </div>
    <Outlet />
    </div>
  )
}

export default product