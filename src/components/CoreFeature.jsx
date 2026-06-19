import React from 'react'
import Container from './Container'
import Flex from './Flex'
import CoreOne from '../assets/Background.svg'
import CoreTwo from '../assets/CoreTwo.png'
import CoreThree from '../assets/CoreThree.png'
import CoreFour from '../assets/CoreFour.png'

const CoreFeature = () => {
    return (
        <>
            <div className='bg-[url(./assets/Background6.png)] bg-cover bg-center bg-no-repeat py-37.5'>
                <Container>
                    <div className='w-201 mx-87.5'>
                        <Flex className='gap-4 justify-center'>
                            <div className='h-1.5 w-1.5 gap-4 bg-white rounded-full my-auto'></div>
                            <p className='font-semibold text-[14px] text-white text-center'>Core Feature</p>
                        </Flex>
                        <h1 className='text-center font-semibold text-5xl text-white leading-13 pt-2.5 w-200'>Core features that power our exceptional services</h1>
                    </div>
                    <Flex className='gap-7.5 pt-20'>
                        <div className='w-86.5'>
                            <div className='rounded-[10px] pl-10 text-white bg-white/10 hover:bg-primary'>
                                <img src={CoreOne} alt="" className='pt-10' />
                                <h3 className='pt-25 text-[20px] font-semibold'>Event Planning Manage</h3>
                                <p className='pt-3 text-[16px]'>Deliver seamless virtual experience
                                    with high-quality streaming and
                                    interactive tools.</p>
                            </div>
                        </div>
                        <div className='w-86.5'>
                            <div className='rounded-[10px] pl-10 text-white bg-white/10 hover:bg-primary'>
                                <img src={CoreTwo} alt="" className='pt-10'/>
                                <h3 className='pt-25 text-[20px] font-semibold'>Event Planning Manage</h3>
                                <p className='pt-3 text-[16px]'>Deliver seamless virtual experience
                                    with high-quality streaming and
                                    interactive tools.</p>
                            </div>
                        </div>
                        <div className='w-86.5'>
                            <div className='rounded-[10px] pl-10 text-white bg-white/10 hover:bg-primary'>
                                <img src={CoreThree} alt="" className='pt-10'/>
                                <h3 className='pt-25 text-[20px] font-semibold'>Event Planning Manage</h3>
                                <p className='pt-3 text-[16px]'>Deliver seamless virtual experience
                                    with high-quality streaming and
                                    interactive tools.</p>
                            </div>
                        </div>
                        <div className='w-86.5'>
                            <div className='rounded-[10px] pl-10 text-white bg-white/10 hover:bg-primary'>
                                <img src={CoreFour} alt="" className='pt-10'/>
                                <h3 className='pt-25 text-[20px] font-semibold'>Event Planning Manage</h3>
                                <p className='pt-3 text-[16px]'>Deliver seamless virtual experience
                                    with high-quality streaming and
                                    interactive tools.</p>
                            </div>
                        </div>
                    </Flex>
                </Container>
            </div>
        </>
    )
}

export default CoreFeature