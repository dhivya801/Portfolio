import React from 'react';
import { motion } from 'framer-motion';
import ProfileCard from './ProfileCard';
import IntroCard from './IntroCard';
import GoalCard from './GoalCard';

const AboutSection = () => {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative overflow-hidden py-24 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-[360px] w-[360px] rounded-full bg-[#A855F7]/20 blur-3xl animate-aurora" />
        <div className="absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-[#38BDF8]/12 blur-3xl animate-float-slow" />
        <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C084FC]/15 blur-3xl animate-float" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_70%)]" />
      </div>

      <div className="relative z-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <p className="mb-4 text-sm uppercase tracking-[0.45em] text-[#94A3B8]/90">About</p>
          <h2 id="about-heading" className="font-clash text-5xl sm:text-6xl md:text-7xl tracking-[-0.04em] text-gradient-purple drop-shadow-[0_0_35px_rgba(168,85,247,0.22)] leading-[0.95]">
            ABOUT ME
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-text-secondary text-base sm:text-lg leading-8">
            Student • Developer • Future AI Engineer
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] items-start"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9, ease: 'easeOut' }}
        >
          <div className="space-y-6">
            <ProfileCard />
          </div>

          <div className="space-y-6">
            <IntroCard />
            <GoalCard />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
