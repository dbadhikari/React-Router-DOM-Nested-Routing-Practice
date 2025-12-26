import React from 'react'
import { Link } from 'react-router-dom'

const navbar = () => {
  return (
    <div className='flex  justify-between px-20 p-5 bg-blue-500 text-white '>
      <h1 className='text-3xl font-extrabold  '>Dipu Adhikari</h1>
       <div className=' flex gap-14 text-2xl font-semibold'>
        <Link to='/' className='hover:text-blue-200'>Home</Link>
        <Link to='/contact' className='hover:text-blue-200'>Contact</Link>
        <Link to='/product' className='hover:text-blue-200'>Product</Link>
       </div>
    </div>
  )
}

export default navbar