import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const TERMINAL_LINES = [
  { text: '> ANALYZING MARKET SENTIMENT...', color: '#ff6b00', delay: 0 },
  { text: '// User input: "Watch for liquidity sweep at 62k"', color: '#6b6b6b', delay: 600 },
  { text: '[AI SYNERGY]: 62.1k support is firming. High-volume cluster detected. Recommend long entry.', color: '#131313', isHighlight: true, delay: 1400 },
  { text: '> CROSS-REFERENCING ORDER BOOK DATA...', color: '#ff6b00', delay: 2600 },
  { text: '// Whale wallet #3f2c detected accumulation phase.', color: '#6b6b6b', delay: 3200 },
  { text: '[AI SYNERGY]: Risk/reward favorable. Confidence: 87%', color: '#131313', isHighlight: true, delay: 4000 },
  { text: '> STREAMING LIVE UPDATES...', color: '#ff6b00', delay: 5200 },
];

function TerminalLine({ line, index }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), line.delay);
    return () => clearTimeout(timer);
  }, [line.delay]);

  if (!visible) return null;

  return (
    <motion.p
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className={`font-mono text-sm leading-relaxed ${line.isHighlight ? 'bg-[rgba(255,107,0,0.08)] p-3 rounded border-l-4 border-[#ff6b00]' : ''}`}
      style={{ color: line.color }}
    >
      {line.text}
    </motion.p>
  );
}

function TerminalWindow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [key, setKey] = useState(0);

  // Re-trigger animation when in view
  useEffect(() => {
    if (isInView) setKey(k => k + 1);
  }, [isInView]);

  return (
    <motion.div
      ref={ref}
      className="relative bg-white p-8 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] border border-black/5"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Scan line effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden"
        style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(255,107,0,0.02) 50%, transparent 100%)' }}
        animate={{ y: ['-100%', '100%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
      />

      {/* Traffic lights */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-2">
          {['bg-red-400', 'bg-amber-400', 'bg-green-400'].map((c, i) => (
            <motion.div
              key={i}
              className={`w-3 h-3 rounded-full ${c}`}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <motion.div
            className="w-2 h-2 rounded-full bg-[#ff6b00]"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="font-mono text-xs text-[#6b6b6b] uppercase tracking-widest">NOTEPAD_SESSION_01</span>
        </div>
      </div>

      {/* Terminal content */}
      <div key={key} className="font-mono text-sm space-y-4 min-h-[200px]">
        {TERMINAL_LINES.map((line, i) => (
          <TerminalLine key={`${key}-${i}`} line={line} index={i} />
        ))}
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5.5 }}
        >
          <span className="font-mono text-[#ff6b00] text-sm">&gt;</span>
          <motion.span
            className="w-2 h-4 bg-[#ff6b00] inline-block cursor-blink"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

const features = [
  'Real-time market context overlay',
  'Automated research synthesis',
  'Personalized alpha alerts',
  'Cross-asset correlation mapping',
];

export default function DynamicContent() {
  return (
    <section className="py-32 bg-white" id="case-studies">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center">
        {/* Terminal mockup */}
        <div className="order-2 md:order-1">
          <TerminalWindow />
        </div>

        {/* Text */}
        <div className="order-1 md:order-2">
          <motion.span
            className="inline-block font-mono text-xs text-[#ff6b00] uppercase tracking-widest mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Intelligence Engine
          </motion.span>
          <motion.h2
            className="font-sora font-bold text-[#131313] mb-6 leading-tight"
            style={{ fontSize: 'clamp(32px, 3.5vw, 48px)' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            The Intelligence of a Team.{' '}
            <span className="gradient-text">The Speed of One.</span>
          </motion.h2>
          <motion.p
            className="font-hanken text-lg text-[#6b6b6b] mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Solopreneurs shouldn't be at a disadvantage. Our live analysis terminal aggregates the processing power of a full-scale research desk into your personal workflow.
          </motion.p>

          <motion.ul
            className="space-y-4 mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
          >
            {features.map((feature) => (
              <motion.li
                key={feature}
                className="flex items-center gap-3"
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
              >
                <motion.span
                  className="material-symbols-outlined text-[#ff6b00]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  whileHover={{ scale: 1.3, rotate: 10 }}
                >
                  check_circle
                </motion.span>
                <span className="font-hanken text-base text-[#131313]">{feature}</span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.a
            href="#"
            className="inline-flex items-center gap-2 text-[#ff6b00] font-mono text-sm font-medium hover:gap-4 transition-all duration-300 group"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            Explore the Documentation
            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">north_east</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
