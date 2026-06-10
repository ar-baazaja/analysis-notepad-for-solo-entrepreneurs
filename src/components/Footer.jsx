import { motion } from 'framer-motion';

const footerLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Security', href: '#' },
  { label: 'Contact Support', href: '#' },
];

const socialIcons = ['language', 'alternate_email'];

export default function Footer() {
  return (
    <footer className="w-full py-16 bg-white border-t border-black/5">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Brand */}
        <motion.div
          className="flex flex-col items-center md:items-start gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#ff6b00] flex items-center justify-center">
              <span className="material-symbols-outlined text-white" style={{ fontSize: 16 }}>analytics</span>
            </div>
            <span className="font-sora font-semibold text-lg text-[#131313]">24/7 Live Analysis</span>
          </div>
          <p className="font-mono text-xs text-[#6b6b6b]">© 2024 24/7 Live Analysis Notepad. All rights reserved.</p>
        </motion.div>

        {/* Links */}
        <motion.div
          className="flex flex-wrap justify-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {footerLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              className="font-mono text-xs text-[#6b6b6b] hover:text-[#ff6b00] transition-colors duration-300 relative group"
              whileHover={{ y: -1 }}
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#ff6b00] group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </motion.div>

        {/* Social */}
        <motion.div
          className="flex gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {socialIcons.map((icon) => (
            <motion.div
              key={icon}
              className="w-10 h-10 rounded-full bg-black/4 flex items-center justify-center cursor-pointer border border-black/5"
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,107,0,0.1)', borderColor: 'rgba(255,107,0,0.3)' }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="material-symbols-outlined text-[#6b6b6b]" style={{ fontSize: 18 }}>{icon}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </footer>
  );
}
