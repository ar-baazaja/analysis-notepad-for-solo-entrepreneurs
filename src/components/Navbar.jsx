import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const navLinks = ['Features', 'Case Studies', 'Pricing', 'Documentation'];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0.6, 0.95]);

  return (
    <motion.header
      className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-black/5"
      style={{ backgroundColor: `rgba(255,255,255,${bgOpacity})` }}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-[1280px] mx-auto px-16 flex justify-between items-center h-20">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.03 }}
        >
          <motion.div
            className="w-8 h-8 rounded-lg bg-[#ff6b00] flex items-center justify-center"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="material-symbols-outlined text-white text-base" style={{ fontSize: 18 }}>analytics</span>
          </motion.div>
          <span className="font-sora text-xl text-[#ff6b00] font-bold tracking-tight">24/7 Live Analysis</span>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link, i) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              className="font-hanken text-[#131313] hover:text-[#ff6b00] transition-colors duration-300 relative group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3, duration: 0.5 }}
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ff6b00] group-hover:w-full transition-all duration-300 rounded-full" />
            </motion.a>
          ))}
        </nav>

        {/* CTA */}
        <motion.button
          className="hidden md:block bg-[#ff6b00] text-white px-8 py-3 rounded-full font-mono text-sm font-medium hover:shadow-[0_10px_20px_rgba(255,107,0,0.35)] transition-all"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.button>

        {/* Mobile menu button */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="material-symbols-outlined text-[#131313]">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile menu */}
      <motion.div
        className="md:hidden overflow-hidden bg-white border-t border-black/5"
        initial={false}
        animate={{ height: menuOpen ? 'auto' : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="px-8 py-6 flex flex-col gap-4">
          {navLinks.map(link => (
            <a key={link} href="#" className="font-hanken text-[#131313] hover:text-[#ff6b00] transition-colors py-2 border-b border-black/5">
              {link}
            </a>
          ))}
          <button className="bg-[#ff6b00] text-white px-6 py-3 rounded-full font-mono text-sm mt-2">
            Get Started
          </button>
        </div>
      </motion.div>
    </motion.header>
  );
}
