'use client';

import { motion } from 'motion/react';
import LoadingImage from './component/loadingImage';
import { FormEvent, useState } from 'react';
import CloseBtn from './component/closeBtn';

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="contact-section relative" aria-labelledby="contact-title">
      <div className="contact-inner">
        <h2 className="contact-label">[Contact]</h2>
        <h3 id="contact-title" className="contact-title md:tracking-[18]  tracking-normal">Let&apos;s get in touch</h3>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="contact-sr-only" htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" placeholder="Name" autoComplete="name" required />

          <label className="contact-sr-only" htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" placeholder="Email" autoComplete="email" required />

          <label className="contact-sr-only" htmlFor="contact-message">Votre message</label>
          <textarea id="contact-message" name="message" placeholder="Ecrivez votre message" rows={5} required />

          <button type="submit">Envoyez</button>
          {submitted && (
            <p className="contact-feedback" role="status">
              Le formulaire est prêt. L&apos;envoi des messages sera activé dès qu&apos;un service de contact sera configuré.
            </p>
          )}
        </form>
        <motion.div className='absolute md:bottom-12 md:right-10 right-5 bottom-15 rotate-12 cursor-pointer md:block hidden' whileInView={{opacity:[0, 1, 1, 0], translateY:[21, 0, 0, 0], rotate:[-0, -12, -12, -15]}} transition={{ease:'easeOut', duration:5, delay:0.3, times:[0, 0.25, 1.5, 5]}} initial={{opacity:0, translateY:21}}>
          <LoadingImage
            src='/images/stick_happy.png'
            alt='Sticker de Jeremie'
            sizes='100px'
            className='size-[100px] rounded-xl'
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
