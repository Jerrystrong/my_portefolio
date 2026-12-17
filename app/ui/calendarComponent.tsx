'use client';
import { motion } from 'motion/react';
import React from 'react';
const CalendarComponent = () => {
    return (
        <div>
            {/* calendar component */}
            <motion.div className='bg-primary rounded-[21px] p-2 w-[120px] text-white fixed bottom-5 md:-translate-x-10 -translate-x-15 -rotate-15 cursor-pointer z-10'
            whileHover={{x:[null,68], y:[null,-48], rotate:15}}
            whileTap={{x:[null,70], y:[null,-48], rotate:15}}
            transition={{duration:0.5, ease:"easeInOut"}}
            >
                <p className='font-Galgo text-2xl'>Available</p>
                <p>10am-7pm african utc+1</p>
            </motion.div>
        </div>
    );
}

export default CalendarComponent;
