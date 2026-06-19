import React from 'react'
import Vid from '../assets/Vid.png'
const Video = () => {
  return (
    <>
    <div className='bg-[url(./assets/Figure.png)] bg-cover bg-center bg-no-repeat py-37.5 flex justify-center items-center'>
    <div className='bg-primary rounded-full w-25 h-25 relative'>
        <img src={Vid} alt="" className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
    </div>
    </div>
    </>
  )
}

export default Video