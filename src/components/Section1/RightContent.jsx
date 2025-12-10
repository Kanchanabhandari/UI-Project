import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div className='flex overflow-x-auto gap-5 h-full w-400 p-2 bg-white ' >
        {props.users.map((el)=> {
          return <RightCard img ={el.img} no ={el.no} text={el.text} btn={el.btn} color={el.color} />
        }) 
        }
    </div>
  )
}

export default RightContent