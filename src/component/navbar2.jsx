import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowBigRight ,ArrowBigLeft , House } from 'lucide-react';

const navbar2 = () => {
 const nav=useNavigate()

  return (
    <div className='flex'>
      <button 
      onClick={()=>{
        nav("/")
      }}
      className='bg-green-300 p-2 px-5 rounded m-2 active:scale-90'>
        <House />
      </button>
      <button
      onClick={()=>{
        nav(-1)
      }}
       className='bg-green-300 p-2 px-5 rounded m-2 active:scale-90'>
        <ArrowBigLeft />
      </button>
      <button
      onClick={()=>{
        nav(+1)
      }}
       className='bg-green-300 p-2 px-5 rounded m-2 active:scale-90'>
        <ArrowBigRight />
      </button>

    </div>
  )
}

export default navbar2