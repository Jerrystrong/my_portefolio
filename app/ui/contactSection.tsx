'use client';

import { motion } from 'motion/react';
import LoadingImage from './component/loadingImage';
import { useState, type FormEvent } from 'react';

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; success: boolean } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
          website: formData.get('website'),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'L’envoi a échoué. Réessaie dans quelques instants.');
      }

      form.reset();
      setFeedback({ message: 'Message envoyé. Merci pour ton message !', success: true });
    } catch (error) {
      setFeedback({
        message: error instanceof Error ? error.message : 'Une erreur est survenue pendant l’envoi.',
        success: false,
      });
    } finally {
      setIsSubmitting(false);
    }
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

          <label className="contact-honeypot" aria-hidden="true">
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Envoi…' : 'Envoyez'}
          </button>
          {feedback && (
            <p className="contact-feedback" role="status" aria-live="polite" data-success={feedback.success}>
              {feedback.message}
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
