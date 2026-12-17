'use client'
import { motion, useScroll, useTransform } from 'motion/react';
import React, { useLayoutEffect, useRef, useState } from 'react';
import OneSvg from './component/oneSvg';
import TwoSection from './component/twoSection';
import { getProject } from '../hook/getProject';
import LoadingImage from './component/loadingImage';
import UpSvg from './component/upSvg';
import { useRouter } from 'next/navigation';



const WorkSection = () => {
    const projects= getProject()
    // =====
    const containerRef = useRef(null)
    const galleryRef = useRef<HTMLDivElement>(null)
    const [distance, setDistance] = useState(0)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    })
    // Move from the first portrait centred to the last one centred
    useLayoutEffect(() => {
        const measure = () => {
            const gallery = galleryRef.current
            const viewport = gallery?.parentElement
            if (gallery && viewport) {
                setDistance(Math.max(0, gallery.scrollWidth - viewport.clientWidth))
            }
        }
        measure()
        window.addEventListener("resize", measure)
        return () => window.removeEventListener("resize", measure)
    }, [])

    const x = useTransform(scrollYProgress, (p) => -p * distance)
    const router=useRouter()
    const routeTo=(id:string, isScroll:boolean=false)=>{
        router.push(`/project/${id}`, { scroll: isScroll })
    }
    return (
        <div className='min-h-svh w-full min-w-0 work-container px-4 md:px-[5%] lg:pt-[50px] mx-0 lg:mt-[50px] mt-3 pt-5' id='work'>
            <motion.h2
            id="work-title"
            className="about-label md:text-5xl text-2xl -translate-y-5"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ amount: 0.7 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >[Work and Experience]</motion.h2>
          {/* work containt */}
          <div className='mt-4'>
            {/* experience */}
            <div className='grid lg:grid-cols-[20%_70%] grid-cols-1'>
                <div className='flex items-center gap-1'>
                    <OneSvg/>
                    <h2 className='font-offBit-bold text-3xl'>Experience</h2>
                </div>
                <div className='grid md:mt-0 mt-3'>
                    <motion.div className="md:py-6 py-4 flex justify-between items-center border-b border-gray-500 cursor-pointer" whileHover={{background:'#bc6c25', color:'#ffffff', paddingRight:12, paddingLeft:12}} whileTap={{background:'#bc6c25', color:'#ffffff', paddingRight:12, paddingLeft:12}}
                    transition={{ease:'easeOut', duration:0.3, delay:0.25}}
                    >
                        <h2>DSCRDC</h2>
                        <p>May 2025- January 2026</p>
                    </motion.div>
                    <motion.div className="md:py-6 py-4 flex justify-between items-center border-b border-gray-500 cursor-pointer" whileHover={{background:'#bc6c25', color:'#ffffff', paddingRight:12, paddingLeft:12}} whileTap={{background:'#bc6c25', color:'#ffffff', paddingRight:12, paddingLeft:12}}>
                        <h2>Dat’Intellik</h2>
                        <p>May 2023- March 2024</p>
                    </motion.div>
                    <motion.div className="md:py-6 py-4 flex justify-between items-center border-b border-gray-500 cursor-pointer"  whileHover={{background:'#bc6c25', color:'#ffffff', paddingRight:12, paddingLeft:12}} whileTap={{background:'#bc6c25', color:'#ffffff', paddingRight:12, paddingLeft:12}}>
                        <h2>Bachelor’s degree</h2>
                        <p>2023- 2024</p>
                    </motion.div>
                </div>
            </div>
            <div className='md:mt-12 mt-8 relative'>
                <div className='grid md:grid-cols-[20%_70%] grid-cols-1'>
                    <div className='flex items-center gap-1'>
                        <TwoSection/>
                        <h2 className='font-offBit-bold text-3xl'>Work</h2>
                    </div>
                    <h3 className='font-Galgo text-[clamp(2.75rem,13vw,6rem)] leading-[0.9] tracking-[0.1em] md:text-9xl md:tracking-[21px] md:absolute relative md:top-9 md:left-5 top-0 left-0 md:mt-0 mt-3'>Featured Projects</h3>
                </div>
                <div className="scroll-horizontal">
                    <div ref={containerRef} className="scroll-container">
                        <div className="sticky-wrapper">
                            <motion.div ref={galleryRef} className="gallery" style={{ x }}>
                                {projects.map((project,index)=>(
                                    <figure key={index} className="card relative cursor-pointer" onClick={()=>{routeTo(project.project_name)}}>
                                        
                                        <LoadingImage
                                            src={project.image}
                                            alt={`Aperçu du projet ${project.name}`}
                                            sizes="(max-width: 767px) 78vw, 300px"
                                            loading={index === 0 ? 'eager' : 'lazy'}
                                            className='project-image border-2 rounded-md'
                                            style={{borderColor: project.color}}
                                        />
                                        <div className='md:p-0 p-1'>
                                            <figcaption className='font-offBit-bold md:text-3xl text-2xl'>{project.name}</figcaption>
                                            <div>
                                                <button className='cursor-pointer group/btn absolute md:top-0 top-2 md:right-0 right-2 bg-white/20 w-8 h-8 rounded-full flex items-center justify-center'>
                                                    <UpSvg className='transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1'/>
                                                </button>
                                                <p>({project.stack.join(',')})</p>
                                                <div className='flex gap-2 items-center md:mt-4 mt-2'>
                                                    <div className={`textured block w-4 h-4 rounded-full border-3 border-white ${project.state === 'dev' ? 'bg-primary' : 'bg-green-800'}`}></div>
                                                    <p>{project.state === 'prod' ? 'In production ' : 'In development...'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </figure>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
    );
}

export default WorkSection;
