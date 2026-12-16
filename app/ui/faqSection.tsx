'use client'
import React, { useState } from 'react';
import RobotSvg from './component/robotSvg';
import { ChevronDown } from '@boxicons/react';

const FaqSection = () => {
    const [openedFaq, setOpenedFaq]=useState(0)
    return (
        <div className='w-full h-svh md:px-[5%] pt-[50px] relative overflow-hidden'>
            <div className='faq-header'>
                <h2 className='font-Galgo sm:text-9xl md:tracking-[21px] text-7xl tracking-[14px] text-right z-50'>Most asked questions</h2>
            </div>
            {/* faq body */}
            <div className='grid grid-cols-1 grid-cols-[20%_80%] gap-6'>
                <div className='sm:block hidden'>
                    <RobotSvg width={250} height={200} className='lg:relative md:absolute md:top-20 md:-left-30 lg:top-0 lg:-left-0'/>
                </div>
                <div className='sm:hidden block'>
                    <RobotSvg width={120} height={80} className='md:relative absolute top-20 -left-15 '/>
                </div>
                <div className='block w-[90%] mx-auto p-5 md:mt-0 mt-3'>
                    {/* common questions */}
                    <div className='question-container flex flex-col items-end gap-6'>
                        <div className='question-items flex flex-col'>
                            <button type='button' aria-expanded={openedFaq === 1} className='flex gap-5 cursor-pointer' onClick={() => setOpenedFaq(openedFaq === 1 ? 0 : 1)}>
                                <h3 className='font-bold md:text-2xl text-xl hover:text-primary transition-colors duration-300 delay-200 text-right'>Where are you based?</h3>
                                <ChevronDown className={`transition-transform duration-300 ${openedFaq === 1 ? 'rotate-180' : 'rotate-0'}`} />
                            </button>
                            <div className={`grid overflow-hidden text-gray-500 transition-all duration-300 ease-in-out ${openedFaq === 1 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                <div className='min-h-0'>
                                    <div className="w-[250px] text-right self-end pt-2">
                                        I&apos;m a software engineer based in Kinshasa,
                                        Democratic Republic of the Congo.
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="question-items flex flex-col">
                            <button type='button' aria-expanded={openedFaq === 2} className="flex items-center gap-5 cursor-pointer" onClick={() => setOpenedFaq(openedFaq === 2 ? 0 : 2)}>
                                <h3 className="font-bold md:text-2xl text-xl hover:text-primary transition-colors duration-300 delay-200 text-right">
                                    What technologies do you work with?
                                </h3>
                                <ChevronDown className={`transition-transform duration-300 ${openedFaq === 2 ? 'rotate-180' : 'rotate-0'}`} />
                            </button>
                            <div className={`grid overflow-hidden text-gray-500 transition-all duration-300 ease-in-out ${openedFaq === 2 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                <div className="min-h-0 flex justify-end">
                                    <div className="w-75 mr-10 text-right pt-2">
                                        I work with modern technologies across frontend,
                                        mobile, and backend development, including Vue.js,
                                        React, Next.js, React Native, Express.js, NestJS,
                                        AdonisJS, and FastAPI.
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="question-items flex flex-col">
                            <button type='button' aria-expanded={openedFaq === 3} className="flex items-center gap-5 cursor-pointer" onClick={() => setOpenedFaq(openedFaq === 3 ? 0 : 3)}>
                                <h3 className="font-bold md:text-2xl text-xl hover:text-primary transition-colors duration-300 delay-200  text-right">
                                    How many hours do you work per day?
                                </h3>
                                <ChevronDown className={`transition-transform duration-300 ${openedFaq === 3 ? 'rotate-180' : 'rotate-0'}`} />
                            </button>
                            <div className={`grid overflow-hidden text-gray-500 transition-all duration-300 ease-in-out ${openedFaq === 3 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                <div className="min-h-0 flex justify-end">
                                    <div className="w-62.5 mr-10 text-right pt-2">
                                        I typically work around 8 hours a day.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='askJey flex flex-col items-end'>
                        {/* chat section */}
                        <div className='chat-messages lg:h-[150px] h-[100px] block  md:w-[400px] w-[300px] overflow-y-scroll'>
                            
                        </div>
                        <div className=''>
                            <div className='input-chat bg-[#C0BFBB]/30 md:w-[400px] w-[300px] h-[50px] py-2 px-3 rounded-xl'>
                                <input type="text" name="chat" id="chat" className='w-full font-offBit placeholder:font-offBit text-lg text-foreground placeholder:text-foreground focus:outline-0 focus:border-0 border-0' placeholder='write your question' />
                            </div>
                            <div className='flex justify-end'>
                                <button className='px-6 py-2 rounded-xl bg-foreground text-white mt-3'>Envoyez</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FaqSection;
