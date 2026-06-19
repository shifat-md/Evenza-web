import React from 'react'
import Container from './Container'
import Flex from './Flex'

const EventSchedule = () => {
    return (
        <>
            <div className='bg-[url(./assets/EventSc.png)] bg-cover bg-center bg-no-repeat py-37.5'>
                <Container>
                    <div className='w-201 mx-87.5 text-white'>
                        <Flex className='gap-4 justify-center'>
                            <div className='h-1.5 w-1.5 gap-4 bg-primary rounded-full my-auto'></div>
                            <p className='font-semibold text-[14px]  text-center'>Our Event Schedule</p>
                        </Flex>
                        <h1 className='text-center font-semibold text-5xl  leading-13 pt-2.5 w-200'>Explore the complete schedule for our event</h1>
                    </div>
                </Container>
            </div>
        </>
    )
}

export default EventSchedule