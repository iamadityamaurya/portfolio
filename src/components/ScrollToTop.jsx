import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger, scrollToTarget } from '../lib/scroll';

// Resolve section links after the preloader and pinned layouts are ready.
const ScrollToTop = ({ ready }) => {
  const { pathname, hash, state } = useLocation();

  useEffect(() => {
    const target = state?.scrollTo || hash.slice(1);
    if (!target) {
      scrollToTarget(0, true);
      return;
    }
    if (!ready) return;

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
      if (document.getElementById(target)) {
        scrollToTarget(`#${CSS.escape(target)}`, true);
      } else {
        scrollToTarget(0, true);
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [pathname, hash, state, ready]);

  return null;
};

export default ScrollToTop;
