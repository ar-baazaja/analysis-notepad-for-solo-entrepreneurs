import { motion, useMotionValue } from 'framer-motion';
import { useRef } from 'react';

function SpotlightCard({ children, className = '', delay = 0, ...props }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`card-spotlight ${className}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default function BentoFeatures() {
  return (
    <section className="py-32 bg-[#ff6b00] relative overflow-hidden" id="features">
      {/* BG decoration */}
      <motion.div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-white/10 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full border border-white/10 pointer-events-none"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />

      <div className="max-w-[1280px] mx-auto px-6 md:px-16 relative z-10">
        {/* Section heading */}
        <div className="text-center mb-20">
          <motion.span
            className="inline-block font-mono text-xs text-white/60 uppercase tracking-widest mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Capabilities
          </motion.span>
          <motion.h2
            className="font-sora font-bold text-5xl text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            The Architecture of Edge
          </motion.h2>
          <motion.p
            className="font-hanken text-lg text-white/75 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Engineered for those who operate at the intersection of high finance and high technology.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[320px]">

          {/* Neural Pattern Recognition — large */}
          <SpotlightCard
            className="md:col-span-8 md:row-span-2 bg-white rounded-2xl border border-white/10 p-10 flex flex-col justify-between group cursor-default"
            delay={0}
          >
            <div className="relative z-10">
              <motion.div
                className="w-14 h-14 rounded-2xl bg-[#ff6b00]/10 flex items-center justify-center text-[#ff6b00] mb-6"
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </motion.div>
              <h3 className="font-sora font-bold text-3xl text-[#131313] mb-4">Neural Pattern Recognition</h3>
              <p className="font-hanken text-base text-[#6b6b6b] max-w-md leading-relaxed">
                Our proprietary models scan global markets, social signals, and news feeds to surface high-probability alpha before it hits the mainstream.
              </p>
            </div>
            <div className="relative z-10 mt-6">
              <img
                className="w-full h-48 object-cover rounded-xl border border-black/5 opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHoCbYQo1u3QdzfWeNCDwLS9zrEiyvf5l8Jx_4zfhLmjYPUN-Q4YHzOSMbkt_ug4eH_Q7u__fzLOljbgJGhrwu4qH-qWFKw4ihCiGHo7twjqfGqJkMSW2G6Y7eq3NV9z3PIuObI5Dh9py_5OGNMiS3kFXWXDXE2CG778y9FvrkOQMD3Yo1UcAV1fYCVMSBf9pl3WNfExqdxRJqm-LTn4SlfPHdF5qqaSIOItgsuRdKu8S2G3U70EnXsJ3Ih240zFTrKT9QKjBvm6f4"
                alt="Neural pattern recognition chart"
              />
            </div>
          </SpotlightCard>

          {/* Live Data Streams — tall */}
          <SpotlightCard
            className="md:col-span-4 md:row-span-2 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-10 flex flex-col justify-between relative overflow-hidden"
            delay={0.1}
          >
            <motion.span
              className="absolute top-0 right-0 p-8 text-[120px] text-white/10 material-symbols-outlined leading-none select-none"
              animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              stream
            </motion.span>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-[#ff6b00] mb-6">
                <span className="material-symbols-outlined text-[32px]">bolt</span>
              </div>
              <h3 className="font-sora font-bold text-3xl text-white mb-4">Live Data Streams</h3>
              <p className="font-hanken text-base text-white/70 leading-relaxed">Direct websocket connections to 40+ exchanges and data providers. Zero latency, total visibility.</p>
            </div>
            <div className="space-y-3 relative z-10">
              {[100, 80, 90].map((w, i) => (
                <div key={i} className="h-2 bg-white/20 rounded-full overflow-hidden shimmer-bar" style={{ width: `${w}%` }} />
              ))}
            </div>
          </SpotlightCard>

          {/* Precision Execution — wide */}
          <SpotlightCard
            className="md:col-span-12 bg-white rounded-2xl border border-white/10 p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-10"
            delay={0.2}
          >
            <div className="flex-1 relative z-10">
              <h3 className="font-sora font-bold text-3xl text-[#131313] mb-2">Precision Execution</h3>
              <p className="font-hanken text-base text-[#6b6b6b] leading-relaxed">
                One-click trade execution across multiple accounts, managed through your notepad terminal.
              </p>
            </div>
            <div className="flex gap-4 relative z-10 flex-wrap">
              {[
                { icon: 'shield', label: 'Security', value: 'AES-256 Cloud' },
                { icon: 'speed', label: 'Speed', value: '15ms Execution' },
                { icon: 'public', label: 'Uptime', value: '99.99% SLA' },
              ].map((badge) => (
                <motion.div
                  key={badge.label}
                  className="p-4 bg-[#ff6b00]/5 rounded-xl border border-black/5 flex items-center gap-3"
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,107,0,0.08)' }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <div className="w-10 h-10 rounded-full bg-[#ff6b00]/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#ff6b00]">{badge.icon}</span>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-[#6b6b6b] uppercase tracking-wider">{badge.label}</div>
                    <div className="font-mono text-sm text-[#131313] font-medium">{badge.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
