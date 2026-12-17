'use client';
import React from 'react';
import Image from "next/image";
import NavigationComponent from './component/navigation';
import { TextureFilter } from './textuteFilter';
import RobotSvg from './component/robotSvg';
import LoadingImage from './component/loadingImage';
import { frame, motion, useSpring, useMotionValueEvent } from "motion/react"

import { RefObject, useEffect, useRef } from "react"
import { ScrambleText } from './component/scrambleText';
import { Mouse } from '@boxicons/react';
import { useRouter } from 'next/navigation';
const spring = { damping: 3, stiffness: 50, restDelta: 0.001 }
const HeroSection = () => {
        const router= useRouter()
        function useFollowPointer(ref: RefObject<HTMLElement | null>) {
            const x = useSpring(0, { stiffness: 200, damping: 20 })
            const y = useSpring(0, { stiffness: 200, damping: 20 })

           useEffect(() => {
                const desktopPointer = window.matchMedia("(min-width: 1024px) and (pointer: fine)")

                const resetPosition = () => {
                    x.set(0)
                    y.set(0)
                }

                const onMove = ({ clientX, clientY, pointerType }: PointerEvent) => {
                    // Ignore touch and pen events so scrolling on mobile cannot drag the robot.
                    if (!desktopPointer.matches || pointerType !== "mouse") return

                    const el = ref.current
                    if (!el) return
                    const r = el.getBoundingClientRect()
                    x.set(clientX - (r.left + r.width / 2)-100)
                    y.set(clientY - (r.top + r.height / 2)+0)
                }

                const onPointerCapabilityChange = () => {
                    if (!desktopPointer.matches) resetPosition()
                }

                window.addEventListener("pointermove", onMove, { passive: true })
                desktopPointer.addEventListener("change", onPointerCapabilityChange)

                return () => {
                    window.removeEventListener("pointermove", onMove)
                    desktopPointer.removeEventListener("change", onPointerCapabilityChange)
                }
                }, [ref, x, y])

            return { x, y }
        }
        const ref = useRef<HTMLDivElement | null>(null)
        const { x, y } = useFollowPointer(ref)
        // useMotionValueEvent(x, "change", (latest) => {
        // console.log("x:", latest)
        // })
        const STACK = [
            "[TypeScript]", "[JavaScript]", "[Python]", "[PHP]",
            "[ExpressJS]", "[AdonisJS]", "[FastAPI]", "[Django]",
        ];
        return (
        <div className="min-w-full bg-light lg:h-[100dvh] h-full">
            <NavigationComponent/>
            <div className='mt-5'>
                {/* text mobile*/}
                <h2 className='md:text-8xl text-3xl font-offBit-bold text-center mt-5 z-50 lg:hidden block p-2' style={{letterSpacing:25}}>JEREMIE KIMPIOKA</h2>
                {/* interactive image */}
                <div className='flex items-center justify-center relative md:mt-0 mt-12'>
                    <RobotSvg className='absolute -top-[35px] left-[42%]' ref={ref} style={{x,y}}/>
                    {/* left text (stack langauge) */}
                    <div className='absolute lg:top-5 bottom-5 md:left-[19%] left-5 z-50'>
                        <ScrambleText texts={STACK} delay={2 * 0.12} />
                    </div>
                    <div className='absolute md:hidden bottom-5 right-5 z-50 flex items-center gap-3'>
                        <p>Scroll down</p>
                        <Mouse/>
                    </div>
                    <div className='relative cursor-pointer'>
                        {/* desktop intro texte */}
                        <div className="absolute bottom-0 z-50 right-0 w-[210px]">
                            <div className="-translate-x-7">
                                <Image src="/svg/arrow_down.svg" width={21} height={21} alt='icon' />
                            </div>
                            <div className='lg:flex items-end gap-1 hidden'>
                                <h2 className='font-Galgo text-white text-[42px] m-0 p-0'>[Intro]</h2>
                                <div className='w-6 h-1 flex rounded-full bg-primary -translate-y-3'></div>
                            </div>
                            <div className='bg-primary px-2 py-1 lg:block hidden'>
                                <p className='font-inter text-[12px] text-foreground p-2 m-0 text-white
                                 font-bold'>
                                    I engineer fast, secure, and
                                    scalable applications with 
                                    intuitive interfaces and 
                                    seamless user experiences.
                                </p>
                                <button className='bg-light text-foreground w-[100px] py-1 rounded-[12px] font-Galgo cursor-pointer hover:scale-95 transition-all duration-300' style={{letterSpacing:2}} onClick={()=>router.push('/#contact')}>Let&apos;s talk</button>
                            </div>
                        </div>
                        <TextureFilter/>
                        {/* desktop image */}
                        <div className='z-40 relative textured cursor-pointer lg:block hidden'>
                            <LoadingImage
                                src="/images/jey.jpeg"
                                alt="Jeremie Kimpioka"
                                width={500}
                                height={500}
                                sizes="500px"
                                className="hero-image-frame-desktop"
                            />
                        </div>
                        {/* textured rect */}
                        <div className='absolute lg:w-[500px] w-[95%] lg:h-[350px] h-[200px]  mx-auto block bg-secondary -left-3 -top-3 z-10 textured'></div>
                        {/* mobile header */}
                        <div>
                            {/* mobile image */}
                            <div className='z-40 relative textured cursor-pointer lg:hidden flex items-center justify-center'>
                                <LoadingImage
                                    src="/images/jey.jpeg"
                                    alt="Jeremie Kimpioka"
                                    width={864}
                                    height={597}
                                    sizes="95vw"
                                    className="hero-image-frame-mobile"
                                />
                            </div>
                            {/* mobile text intro responsive */}
                            <div className='lg:hidden relative z-50 flex flex-col -translate-y-21 p-3'>
                                <div className="-translate-x-7">
                                    <Image src="/svg/arrow_down.svg" width={21} height={21} alt='icon' />
                                </div>
                                <div className='flex items-end gap-1'>
                                    <h2 className='font-Galgo text-white text-[42px] m-0 p-0'>[Intro]</h2>
                                    <div className='w-6 h-1 flex rounded-full bg-primary -translate-y-3'></div>
                                </div>
                                <div className='px-2 py-1'>
                                    <p className='font-inter text-[16px] text-black p-2 m-0 font-bold'>
                                        I engineer fast, secure, and
                                        scalable applications with 
                                        intuitive interfaces and 
                                        seamless user experiences.
                                    </p>
                                    <button className='bg-black text-white w-[150px] py-1 rounded-[12px] font-Galgo cursor-pointer text-2xl' style={{letterSpacing:4}} onClick={()=>router.push('/#contact')}>Let&apos;s talk</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* text name table and desktop*/}
                <h2 className='md:text-8xl text-2xl font-offBit-bold text-center mt-5 z-50 lg:block hidden' style={{letterSpacing:25}}>JEREMIE KIMPIOKA</h2>
            </div> 
        </div>
    );
}

export default HeroSection;
