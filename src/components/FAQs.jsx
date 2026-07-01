import React, { useState } from 'react'
import FaqImg from '../assets/faqs.png'
import Container from './Container'
import Flex from './Flex'

const FAQs = () => {
  const [show, setShow] = useState()
  return (
    <>
      <div>
        <Container>
          <Flex className='py-25 gap-11'>
            <div>
              <img src={FaqImg} alt="" />
            </div>
            <div>
              <Flex className='gap-2'>
                <div className='h-1.5 w-1.5 bg-primary rounded-full my-auto'></div>
                <p className='font-semibold text-[14px] text-secondary text-center'>FAQs</p>
              </Flex>
              <h1 className='text-secondary font-semibold text-5xl leading-13 pt-2.5 w-200'>What our customers say about their
                experience</h1>
              <div className='mt-9'>
                <div className='px-6.25 py-5.75 rounded-[20px] bg-[#F6F6F7]'>
                  <h2 className='flex justify-between'>1. How does the complete event register process actually work?
                    {

                    }
                  </h2>
                </div>
              </div>
            </div>
          </Flex>
        </Container>
      </div>
    </>
  )
}

export default FAQs