import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const product = () => {
  return (
    <div>
    <div className='flex gap-10 justify-center bg-gray-600 text-white'>
      <Link to='/product/man' className='text-2xl '>Man</Link>
      <Link to='/product/women' className='text-2xl '>Woman</Link>
      <Link to='/product/kids' className='text-2xl '>Kids</Link>
       
    </div>
    <Outlet />
    </div>
  )
}

export default product