import React from 'react'
import Container from './Container'
import Flex from './Flex'
import { useState } from 'react'
import FooterLogo from '../assets/logo.svg.png'

const Footer = () => {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState('')
    const handleSubmit = (e) => {
        e.preventDefault()
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus('ok'); setEmail('') } else { setStatus('err') }
    }
    return (
        <>
            <div id='contact' className='bg-[url(./assets/Footer.png)] bg-cover bg-center bg-no-repeat py-37.5'>
                <Container>
                    <Flex className='mt-25'>
                        <h2 className='text-white w-170 font-semibold text-5xl'>Join our newsletter for event
                            important announcement</h2>
                        <div className='ml-87.75'>
                            <p className='text-white'>Stay informed with instant updates delivered straight to
                                your inbox.</p>
                            <form onSubmit={handleSubmit} className='newsletter relative mt-5 w-105' noValidate>
                                <input type='email' name='email' id='newsletter-email' aria-label='Email address' placeholder='Enter your email address' value={email} onChange={(e)=>{setEmail(e.target.value); setStatus('')}} className='bg-white/10 w-full rounded-full py-5 placeholder:text-white/60' />
                                <button type='submit' aria-label='Subscribe' className='btn-glow absolute right-2 top-1/2 -translate-y-1/2 size-12 rounded-full text-white cursor-pointer'><i className='fa-solid fa-arrow-right'></i></button>
                                <p role='status' className={`absolute left-6 top-full mt-2 text-sm ${status==='ok' ? 'text-green-300' : 'text-red-300'}`}>{status==='ok' ? 'Thanks for subscribing!' : status==='err' ? 'Please enter a valid email address.' : ''}</p>
                            </form>
                        </div>
                    </Flex>
                    <div className='mt-22.5 w-350 h-px bg-gray-500'></div>
                    <Flex className='mt-22'>
                        <div className='w-90.25'>
                            <img src={FooterLogo} alt="" />
                            <p className='text-white mt-10'>Experience a world-class conference designed
                                to inspire innovation, empower professionals,
                                and connect leaders from around the globe.</p>
                        </div>
                        <ul className='text-white ml-150'>
                            <li className='text-[20px] font-semibold'>Quick Links</li>
                            <li className='mt-2.5'><a href='#home'>Home</a></li>
                            <li className='mt-2.5'><a href='#about'>About Us</a></li>
                            <li className='mt-2.5'><a href='#speakers'>Speakers</a></li>
                            <li className='mt-2.5'><a href='#schedule'>Events</a></li>
                            <li className='mt-2.5'><a href='#contact'>Contact Us</a></li>
                        </ul>
                        <ul className='text-white ml-10'>
                            <li className='text-[20px] font-semibold'>Schedules</li>
                            <li className='mt-2.5'><a href='#schedule'>Event Management</a></li>
                            <li className='mt-2.5'><a href='#schedule'>Live Streaming</a></li>
                            <li className='mt-2.5'><a href='#schedule'>Virtual Event Setup</a></li>
                            <li className='mt-2.5'><a href='#speakers'>Keynote Sessions</a></li>
                            <li className='mt-2.5'><a href='#pricing'>Networking Programs</a></li>
                        </ul>
                        <ul className='text-white ml-10 '>
                            <li className='text-[20px] font-semibold'>Get In Touch</li>
                            <li className='mt-2.5'><a href='tel:+00123456789'>+00 123 456 789</a></li>
                            <li className='mt-2.5'><a href='mailto:support@domainname.com'>support@domainname.com</a></li>
                            <li className='mt-2.5'>45/2 Central Business Innovation
                                Near International Trade Tower</li>

                        </ul>
                    </Flex>
                </Container>
            </div>
        </>
    )
}

export default Footer