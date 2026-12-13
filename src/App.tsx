import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion';
import { useLang } from './lib/lang';
import { Nav, MobileBar } from './components/Nav';
import { Hero } from './components/Hero';
import { MostOrdered } from './components/MostOrdered';
import { MenuSection } from './components/MenuSection';
import { About } from './components/About';
import { Reviews } from './components/Reviews';
import { Visit } from './components/Visit';
import { Footer } from './components/Footer';
import { AgaveDivider } from './components/AgaveDivider';

export default function App() {
  const { t } = useLang();
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only-focusable fixed left-4 top-4 z-50 rounded-full bg-cal px-4 py-2 font-semibold text-noche">
          {t.skip}
        </a>
        <Nav />
        <main id="main">
          <Hero />
          <MostOrdered />
          <MenuSection />
          <AgaveDivider className="mx-auto block h-12 w-full max-w-[var(--maxw)] px-[var(--gutter)] opacity-60" />
          <About />
          <Reviews />
          <Visit />
        </main>
        <Footer />
        <MobileBar />
      </MotionConfig>
    </LazyMotion>
  );
}
