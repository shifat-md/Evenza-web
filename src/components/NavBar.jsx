import React from 'react'
import Logo from "../assets/Link.png"
import Container from './Container'
import Flex from './Flex'
import Button from './Button'

const NavBar = () => {
    return (
        <>
            <nav className='absolute top-0 left-0 w-full backdrop-blur-md bg-white/5 border-b border-white/10 text-white py-6.25 z-50'>
                <Container>
                    <Flex className='justify-between items-center'>
                        <div>
                            <img src={Logo} alt="" />
                        </div>
                        <ul className='nav-links flex gap-5 items-center'>
                            <li><a href='#home'>Home</a></li>
                            <li><a href='#about'>About Us</a></li>
                            <li><a href='#schedule'>Schedule</a></li>
                            <li><a href='#blog'>Blog</a></li>
                            <li><a href='#pricing'>Pages</a></li>
                            <li><a href='#contact'>Contact Us</a></li>
                        </ul>
                        <Button>Join the Conference</Button>
                    </Flex>
                </Container>
            </nav>
        </>
    )
}

export default NavBar
