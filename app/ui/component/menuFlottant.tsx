'use client'
import { useScroll, motion, useMotionValueEvent } from 'motion/react';
import React, { useState } from 'react';
interface menuFlottantProps{
    onClick?:()=>void,
}
const MenuFlottant = ({onClick}:menuFlottantProps) => {
    
  const {scrollYProgress} = useScroll()
  const [isScrolling, setIsScrolling]=useState(false)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setIsScrolling(latest>0.1)
  })
    return (
        isScrolling && (
            <motion.div
                className='fixed bottom-5 right-5 w-[50px] h-[50px] border border-primary rounded-full flex justify-center items-center cursor-pointer z-10 hover:bg-primary transition-all duration-300 delay-200 p-2'
                whileHover={{ scale: 1.1, backgroundColor: '#bc6c25', skewX: 4 }}
                whileTap={{ scale: 1.1, backgroundColor: '#bc6c25', skewX: 4 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                whileInView={{opacity:1, translateY:0}}
                initial={{opacity:0, translateY:20}}
                exit={{opacity:0, translateY:25}}
                onClick={onClick}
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
        )
    );
}

export default MenuFlottant;
