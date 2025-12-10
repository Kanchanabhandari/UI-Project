import React from 'react'
import { ArrowUpRight } from 'lucide-react';

const LeftContent = () => {
  return (
    <div className='h-full pt-10 flex flex-col w-80 bg-white ' >
        <h1 className='text-5xl font-bold ' >Prospective customer segmentation</h1>
        <p className='py-10 text-xl'>Depending on customer satisfaction and access to <br></br> banking products, potential <br></br> target audience can be divided into three groups</p>
        <div className='py-25'>
            <ArrowUpRight size={50} /> 
        </div>
    </div>
  )
}

export default LeftContent