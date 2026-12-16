import { Github, Linkedin, TwitterX } from '@boxicons/react';

const FooterSection = () => {
    return (
        <footer className='mx-auto w-[90%] px-3 py-8 sm:py-5'>
            <div className='flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between'>
                <h1 className='font-Galgo text-5xl leading-none'>JK</h1>

                <a href="mailto:jeremiekimpioka52@gmail.com" className='text-foreground'>
                    mail: jeremiekimpioka52@gmail.com
                </a>

                <div className='flex items-center gap-6'>
                    <a href="https://github.com/Jerrystrong" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className='text-foreground'>
                        <Github />
                    </a>
                    <a href="https://www.linkedin.com/in/jeremie-kimpioka-8805a025a?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className='text-foreground'>
                        <Linkedin />
                    </a>
                    <a href="https://x.com/jeremiekimpioka?s=11" target="_blank" rel="noopener noreferrer" aria-label="X" className='text-foreground'>
                        <TwitterX />
                    </a>
                </div>

                <p className='text-sm text-foreground/70'>Copyright © 2026 Jeremie Kimpioka</p>
            </div>
        </footer>
    );
};

export default FooterSection;
