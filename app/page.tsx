import HeroSection from "./ui/heroSection";
import CalendarComponent from "./ui/calendarComponent";
import AboutSection from "./ui/aboutSection";
import Scrollbar from "./ui/scrollbar";
import BottomMenu from "./ui/bottomMenu";
import WorkSection from "./ui/workSection";
import ContactSection from "./ui/contactSection";
import FaqSection from "./ui/faqSection";
import FooterSection from "./ui/footerSection";

export default function Home() {
  return (
    <div>
      <main>
        {/* menu */}
        <BottomMenu />
        <div id="home" className="hero-shell">
          <CalendarComponent />
          <HeroSection />
        </div>
        <AboutSection />
        <WorkSection/>
        <ContactSection />
        <FaqSection/>
      </main>
      <footer>
        <FooterSection/>
      </footer>
      <Scrollbar />
    </div>
  );
}
