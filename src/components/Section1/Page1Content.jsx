import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='h-[85vh] flex gap-12 items-center py-3 px-18 bg-white'>
        <LeftContent/>
        <RightContent users ={props.users}/>
    </div>
  )
}

export default Page1Content