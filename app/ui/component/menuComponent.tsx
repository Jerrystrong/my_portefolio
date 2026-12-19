import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type Variants } from "motion/react";
import CloseBtn from "./closeBtn";
import HomeSvg from "./homeSvg";
import WorkSvg from "./workSvg";
import MessageSvg from "./messageSvg";
import AboutSvg from "./aboutSvg";
import { useRouter } from "next/navigation";
import { Github, Linkedin, TwitterX } from "@boxicons/react";

type MenuComponentProps = {
  showMenu: boolean;
  toggleMenu: () => void;
};

// easeInOutQuart : démarrage et arrivée doux, milieu rapide
const EASE = [0.76, 0, 0.24, 1] as const;

const panel: Variants = {
  hidden: { y: "-100%" },
  show: {
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE,
      delayChildren: 0.35,    
      staggerChildren: 0.08,
    },
  },
  exit: {
    y: "-100%",
    transition: { duration: 0.55, ease: EASE },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, transition: { duration: 0.15 } }, // le contenu disparaît vite
};

export const MenuComponent = ({ showMenu, toggleMenu }: MenuComponentProps) => {
  const router=useRouter()
  useEffect(() => {
    if (!showMenu) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // bloque le scroll derrière

    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && toggleMenu();
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showMenu, toggleMenu]);
  const links=[
    {name:'Home', link:'home'},
    {name:'About', link:'about'},
    {name:'Work', link:'work'},
    {name:'Contact', link:'contact'},
  ]
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {showMenu && (
        <motion.div
          key="menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal"
          className="fixed inset-0 z-[100] flex min-h-dvh w-full flex-col overflow-y-auto bg-primary px-4 py-4 sm:px-8 sm:py-6 will-change-transform"
          variants={panel}
          initial="hidden"
          animate="show"
          exit="exit"
          style={{zIndex:9999}}
        >
          <motion.div variants={item} className="flex w-full shrink-0 justify-end">
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={toggleMenu}
              className="flex size-11 items-center justify-center rounded-full border border-white cursor-pointer"
            >
              <CloseBtn/>
            </button>
          </motion.div>
            <div className="grid flex-1 grid-rows-4 gap-2 py-4 sm:gap-4 sm:py-6">
                {links.length>0 && links.map((link)=>(
                    <motion.div
                      key={link.link}
                      variants={item}
                      className="flex min-h-0 cursor-pointer items-center justify-between gap-4 border-b border-dashed border-b-white/70 px-2 py-3 text-white/60 sm:px-4"
                      whileHover={{ scale: 0.95, color:'#ffffff' }}
                      whileTap={{ scale: 0.95, color:'#ffffff' }}
                      transition={{ duration: 0.3, ease: "easeInOut", delay:0.15 }}
                      onClick={()=> {
                        toggleMenu()
                        router.push(`/#${link.link}`, {scroll: true})
                      }}
                    >
                        <span className="font-Galgo text-[clamp(2.5rem,11vw,7rem)] leading-none">{link.name}</span>
                        {link.link==='home'?<HomeSvg color={`#ffffff`} />:link.link==='work'?<WorkSvg color={`#ffffff`}/>:link.link==='contact'?<MessageSvg color={`#ffffff`}/>:<AboutSvg/>}
                    </motion.div>))
                }
            </div>
          <div className='flex items-center gap-6'>
                <a href="https://github.com/Jerrystrong" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className='text-white/60 hover:text-white transition-colors duration-300'>
                    <Github />
                </a>
                <a href="https://www.linkedin.com/in/jeremie-kimpioka-8805a025a?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className='text-white/60 hover:text-white transition-colors duration-300'>
                    <Linkedin />
                </a>
                <a href="https://x.com/jeremiekimpioka?s=11" target="_blank" rel="noopener noreferrer" aria-label="X" className='text-white/60 hover:text-white transition-colors duration-300'>
                    <TwitterX />
                </a>
            </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};
export default MenuComponent;
