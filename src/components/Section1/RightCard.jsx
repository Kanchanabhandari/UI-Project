import React from 'react'
import { ArrowRight } from 'lucide-react';

const RightCard = (props) => {
  return (
    <div className='h-full w-80 shrink-0 overflow-hidden relative rounded-4xl  '>
        <img className='h-full w-full object-cover ' src={props.img}></img>
        <div className='absolute top-6 left-6 w-full h-full pr-20' > 
            <h2 className='h-10 w-10 text-xl/9 text-center rounded-4xl bg-white ' > {props.no} </h2>
            <p className='pt-57 text-white text-xl ' >{props.text}</p>
            <div className='flex pt-20'>
                <button style={{backgroundColor:props.color}} className=' text-white h-10 w-55 rounded-4xl ' > {props.btn} </button>
                <button style={{backgroundColor:props.color}} className=' text-white h-10 w-10 rounded-4xl text-center' > <ArrowRight size={32} /> </button>
            </div>

        </div>
    </div>
  )
}

export default RightCard