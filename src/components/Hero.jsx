import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function ParticleDot({ style }) {
  return (
    <motion.div
      className="particle-dot"
      style={style}
      animate={{
        y: [0, -30, 0],
        x: [0, 10, 0],
        opacity: [0.4, 0.8, 0.4],
      }}
      transition={{
        duration: style.duration || 4,
        repeat: Infinity,
        delay: style.delay || 0,
        ease: 'easeInOut',
      }}
    />
  );
}

export default function Hero() {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [14, -14]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-14, 14]), { stiffness: 150, damping: 20 });
  const scale = useSpring(1, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseEnter = () => scale.set(1.05);
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    scale.set(1);
  };

  const particles = [
    { width: 8, height: 8, top: '20%', left: '5%', duration: 5, delay: 0 },
    { width: 5, height: 5, top: '60%', left: '10%', duration: 7, delay: 1 },
    { width: 12, height: 12, top: '40%', left: '15%', duration: 4, delay: 2 },
    { width: 6, height: 6, top: '80%', left: '80%', duration: 6, delay: 0.5 },
    { width: 10, height: 10, top: '15%', left: '85%', duration: 5, delay: 1.5 },
    { width: 7, height: 7, top: '70%', left: '90%', duration: 8, delay: 0.2 },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Animated background gradient blobs */}
      <motion.div
        className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.07) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.05) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.2, 1], x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <ParticleDot key={i} style={p} />
      ))}

      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="max-w-[1280px] mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10 pt-20">
        {/* Left: Text */}
        <div className="md:col-span-6 flex flex-col justify-center">
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(255,107,0,0.08)] border border-[#ff6b00]/20 w-fit mb-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-[#ff6b00]"
              animate={{ scale: [1, 1.4, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-mono text-xs text-[#ff6b00] uppercase tracking-widest font-bold">The Solopreneur's Edge</span>
          </motion.div>

          <motion.h1
            className="font-sora font-bold text-[#131313] leading-[1.05] mb-6"
            style={{ fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: '1.05' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Your Intelligence <br />
            <motion.span
              className="gradient-text"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Never Sleeps.
            </motion.span>
          </motion.h1>

          <motion.p
            className="font-hanken text-lg text-[#6b6b6b] mb-10 max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            A high-performance live analysis engine disguised as a minimalist notepad. Capture thoughts, stream live data, and let our AI synthesize your "Unfair Advantage" 24/7.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <motion.button
              className="bg-[#ff6b00] text-white px-10 py-5 rounded-full font-sora text-[18px] font-semibold flex items-center justify-center gap-2 relative overflow-hidden"
              whileHover={{ scale: 1.04, boxShadow: '0 20px 40px rgba(255,107,0,0.4)' }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.span
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
              Deploy Your Instance
              <span className="material-symbols-outlined" style={{ fontSize: 20 }}>arrow_forward</span>
            </motion.button>
            <motion.button
              className="bg-white border border-black/10 text-[#131313] px-10 py-5 rounded-full font-sora text-[18px] font-semibold hover:border-[#ff6b00]/30 hover:bg-[rgba(255,107,0,0.03)] transition-all"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              View Demo
            </motion.button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="flex gap-8 mt-12 pt-8 border-t border-black/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {[['1,200+', 'Active Users'], ['40+', 'Data Sources'], ['15ms', 'Execution Speed']].map(([val, label]) => (
              <div key={label} className="flex flex-col">
                <span className="font-sora font-bold text-2xl gradient-text">{val}</span>
                <span className="font-mono text-xs text-[#6b6b6b] uppercase tracking-wider mt-0.5">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Tilted 3D card */}
        <div className="md:col-span-6 flex items-center justify-center mt-12 md:mt-0">
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              scale,
              transformStyle: 'preserve-3d',
              perspective: 800,
              cursor: 'pointer',
            }}
            initial={{ opacity: 0, y: 60, rotateX: 15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[560px]"
          >
            <div className="rounded-2xl overflow-hidden bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)] border border-black/5">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB_Wcw3chPjz4YONU79eihqdWEz1W5yq0I6k8SC4eLoCd7Ftry4C8WLufyA_kmci16XMj6821v4oJLbhbXyOGIolyZYuGZ0thqKTEUpd65g5eb5nA7gNriU1VNqb9JthRkhQuU67rR4uo9rYdrMgIzWlRdaZtsUQnHXMWEFCMKvkpvrytceKQe4MZ6H9cIJFJdHb3gs8abVhzjJliYsj2k87yNVu59BjNZsrBhmKsaWo-E-MBdbqeDXlbz7Eta5m_nuEaKgK3oJ8BJ"
                alt="Live Analysis Notepad Interface"
                className="w-full h-auto object-contain"
              />
            </div>
            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#131313]/90 text-white px-4 py-2 rounded-2xl font-mono text-xs border border-[#ff6b00]/30 backdrop-blur-sm whitespace-nowrap"
              style={{ translateZ: 20 }}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="text-[#ff6b00]">●</span> 24/7 Live Analysis Notepad
            </motion.div>

            {/* Reflection */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)' }} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
