'use client';
import React, { useState } from 'react';
import MenuComponent from './menuComponent';
import { motion } from 'motion/react';

const NavigationComponent = () => {
    const [showMenu, setShowMenu]=useState(false)
    const onToggleMenu=()=> setShowMenu(false)
    return (
        <div className="flex justify-between items-center w-full p-[21px] text-foreground">
            <h1 className='font-Galgo text-5xl'>JK</h1>
            <div className='flex items-center gap-2'>
                <div className='block w-3 h-3 rounded-full bg-primary'></div>
                <p className='font-Galgo text-5xl text-foreground'>Open for freelancing</p>
            </div>
            <motion.div
                className='w-[50px] h-[50px] border border-black rounded-full lg:hidden flex justify-center items-center cursor-pointer z-10 transition-all duration-300 delay-200 p-2'
                whileTap={{ scale: 1.1, backgroundColor: '#bc6c25', skewX: 4 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                onClick={()=> setShowMenu(true)}
            >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g strokeWidth="0"></g>
                    <g strokeLinecap="round" strokeLinejoin="round"></g>
                    <g>
                        <rect width="24" height="24" fill=""></rect>
                        <path d="M6 12H18" className="stroke-2 stroke-black" strokeLinecap="round" strokeLinejoin="round"></path>
                        <path d="M6 15.5H18" className="stroke-2 stroke-black" strokeLinecap="round" strokeLinejoin="round"></path>
                        <path d="M6 8.5H18" className="stroke-2 stroke-black" strokeLinecap="round" strokeLinejoin="round"></path>
                    </g>
                </svg>
            </motion.div>
            <nav className='lg:flex gap-10 hidden'>
                <a href="#about" className='font-inter text-xl'>About</a>
                <a href="#work" className='font-inter text-xl'>Work</a>
                <a href="#contact" className='font-inter text-xl'>Contact</a>
            </nav>
            <MenuComponent showMenu={showMenu} toggleMenu={onToggleMenu}/>
        </div>
    );
}

export default NavigationComponent;
