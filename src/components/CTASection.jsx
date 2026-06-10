import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function CTASection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section className="py-32 relative overflow-hidden" ref={ref}>
      {/* Parallax background circles */}
      <motion.div
        className="absolute -top-20 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.06) 0%, transparent 70%)', y }}
      />
      <motion.div
        className="absolute -bottom-10 left-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.04) 0%, transparent 70%)', y: useTransform(scrollYProgress, [0, 1], [-40, 40]) }}
      />

      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <motion.div
          className="bg-[#131313] rounded-3xl p-12 md:p-24 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Animated grid on dark bg */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />

          {/* Orange glow orb */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.12) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Rotating ring */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5 pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          />

          <div className="relative z-10">
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#ff6b00]/30 bg-[#ff6b00]/10 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-[#ff6b00]"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="font-mono text-xs text-[#ff6b00] uppercase tracking-widest">Limited Spots Available</span>
            </motion.div>

            <motion.h2
              className="font-sora font-bold text-white mb-8 leading-tight"
              style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Ready to Claim Your<br />
              <span className="gradient-text">Unfair Advantage?</span>
            </motion.h2>

            <motion.p
              className="font-hanken text-lg text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Join 1,200+ high-performance solos who have automated their market intelligence pipeline.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <motion.button
                className="bg-[#ff6b00] text-white px-12 py-5 rounded-full font-sora font-semibold text-lg relative overflow-hidden"
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(255,107,0,0.4)' }}
                whileTap={{ scale: 0.97 }}
              >
                <motion.span
                  className="absolute inset-0 bg-white/15"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
                Start Free Trial
              </motion.button>
              <motion.button
                className="bg-transparent border border-white/20 text-white px-12 py-5 rounded-full font-sora font-semibold text-lg hover:bg-white/8 transition-all"
                whileHover={{ scale: 1.03, borderColor: 'rgba(255,107,0,0.5)' }}
                whileTap={{ scale: 0.97 }}
              >
                Contact Sales
              </motion.button>
            </motion.div>

            <motion.p
              className="mt-8 text-white/30 font-mono text-xs uppercase tracking-widest"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              No Credit Card Required · 14-Day Free Access
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
