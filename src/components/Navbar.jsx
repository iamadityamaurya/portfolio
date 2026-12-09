import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { scrollToTarget } from '../lib/scroll';

const navItems = [
  { label: 'work', to: '/experience' },
  { label: 'about', hash: 'about' },
  { label: 'projects', to: '/projects' },
  { label: 'open source', href: 'https://pullroom.adityamaurya.dev/' },
  { label: 'contact', hash: 'contact' },
];

export const Navbar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goHash = (e, hash) => {
    e.preventDefault();
    if (pathname === '/') scrollToTarget(`#${hash}`);
    else navigate('/', { state: { scrollTo: hash } });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-2 sm:px-6 md:px-8 py-3 sm:py-4 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a0a]/85 backdrop-blur-md border-b border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.5)] py-2.5 sm:py-3.5'
          : 'bg-transparent py-3.5 sm:py-5'
      } text-white`}
    >
      <Link
        to="/"
        className="group flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base md:text-lg font-bold tracking-tight select-none cursor-pointer shrink-0"
        aria-label="Aditya Kumar Maurya, home"
      >
        <span className="transition-transform duration-300 group-hover:scale-105">
          Aditya.
        </span>
      </Link>

      <nav
        className="flex flex-wrap items-center justify-end whitespace-nowrap sm:gap-1 md:gap-2 font-mono text-[10px] min-[360px]:text-[11px] sm:text-xs md:text-sm"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {navItems.map((item, idx) => {
          const isCurrent = item.to ? pathname === item.to : false;
          const isHovered = hoveredIndex === idx;

          const content = (
            <span className="relative z-10 px-1 min-[390px]:px-2 sm:px-3 py-1 sm:py-1.5 block">
              {item.label}
              {isHovered && (
                <motion.span
                  layoutId="navHoverPill"
                  className="absolute inset-0 bg-white/10 rounded-full -z-10"
                  transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                />
              )}
              {isCurrent && !isHovered && (
                <span className="absolute bottom-0 inset-x-2 sm:inset-x-3 h-[2px] bg-[#2b4bff] rounded-full shadow-[0_0_6px_#2b4bff]" />
              )}
            </span>
          );

          return item.to ? (
            <Link
              key={item.label}
              to={item.to}
              onMouseEnter={() => {
                setHoveredIndex(idx);
              }}
              className={`transition-opacity duration-200 relative ${
                isCurrent ? 'opacity-100 text-white font-medium' : 'opacity-65 hover:opacity-100'
              }`}
            >
              {content}
            </Link>
          ) : (
            <a
              key={item.label}
              href={item.href ?? `/#${item.hash}`}
              target={item.href ? '_blank' : undefined}
              rel={item.href ? 'noopener noreferrer' : undefined}
              onClick={item.hash ? (e) => goHash(e, item.hash) : undefined}
              onMouseEnter={() => {
                setHoveredIndex(idx);
              }}
              className="opacity-65 hover:opacity-100 transition-opacity duration-200 relative"
            >
              {content}
            </a>
          );
        })}
      </nav>
    </header>
  );
};

export default Navbar;
