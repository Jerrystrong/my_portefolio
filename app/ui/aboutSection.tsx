'use client';

import { motion } from 'motion/react';
import { useState } from 'react';

const stacks = [
  ['JavaScript & TypeScript', 'ReactJS, VueJS, NextJS', 'React Native, Figma'],
  ['TypeScript, Python, PHP, C', 'ExpressJS, AdonisJS, FastAPI', 'Postman, Claude Code, Codex'],
];

const AboutSection = () => {
  const [hoveredSlogan, setHoveredSlogan] = useState<string | null>(null)
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-inner">
        <motion.div
          className="about-manifesto"
          initial={{ opacity: 0, y: 21 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.25 }}
          transition={{ duration: 0.85, delay:0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {['Code', 'Create', 'Innovate', 'Transform'].map((word, index) => (
            <span key={word} style={{ transitionDelay: `${index * 80}ms`, letterSpacing: 5 }} className={`font-Galgo text-5xl cursor-pointer transition-all duration-300 ${hoveredSlogan === word ? 'textured' : ''}`} onMouseEnter={() => setHoveredSlogan(word)} onMouseLeave={() => setHoveredSlogan(null)}>{word}</span>
          ))}
        </motion.div>

        <div className="about-content">
          <motion.h2
            id="about-title"
            className="about-label md:text-5xl text-2xl -translate-y-5"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ amount: 0.7 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >[Bio]</motion.h2>

          <motion.div
            className="bio-frame relative border-2 border-primary md:p-6 p-1"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* 4 sides corner */}
            <div>
              <div className='absolute rounded-full bg-primary w-6 h-6 textured border-5 border-white -top-3 -left-3'></div>
              <div className='absolute rounded-full bg-primary w-6 h-6 textured border-5 border-white -top-3 -right-3'></div>
              <div className='absolute rounded-full bg-primary w-6 h-6 textured border-5 border-white -bottom-3 -right-3'></div>
              <div className='absolute rounded-full bg-primary w-6 h-6 textured border-5 border-white -bottom-3 -left-3'></div>
            </div>
            <p className="md:min-w-[780px] w-[90%]">
              I&apos;m Jeremie KIMPIOKA, a Software Engineer passionate about building modern digital experiences.
              <br />I develop full-stack web and mobile applications, focusing on intuitive interfaces, seamless user
              experiences, and scalable, secure backend architectures. <span className='md:inline hidden'> I&apos;m also an AI enthusiast with a growing
              interest in Machine Learning and AI Engineering, constantly exploring new technologies and possibilities
              to build smarter solutions.</span>
            </p>
          </motion.div>
        </div>

        <motion.div
          className="stack-block md:min-w-[780px] w-[90%]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3>My stacks</h3>
          <div className="stack-columns">
            {stacks.map((column, index) => (
              <ul key={index}>
                {column.map((stack) => (
                  <motion.li
                    key={stack}
                    className="font-offBit stack-reveal"
                    whileHover="hover"
                    whileTap="hover"
                    initial="rest"
                    animate="rest"
                  >
                    <span className="stack-reveal-window">
                      <motion.span
                        className="stack-reveal-track"
                        variants={{
                          rest: { y: '0%' },
                          hover: { y: '-50%' },
                        }}
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        aria-hidden="true"
                      >
                        <span className="stack-reveal-text">{stack}</span>
                        <span className="stack-reveal-text text-primary">{stack}</span>
                      </motion.span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
