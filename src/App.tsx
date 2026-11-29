import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Home from './components/Home';
import PrivacyPolicy from './components/PrivacyPolicy';
import BotTerms from './components/BotTerms';
import BotPrivacy from './components/BotPrivacy';
import NotFound from './components/NotFound';

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen w-full cosmic-canvas font-body text-[#f4f1e8] overflow-x-hidden">
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/botterms" element={<BotTerms />} />
            <Route path="/botprivacy" element={<BotPrivacy />} />
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </MotionConfig>
    </div>
  );
}

export default App;
