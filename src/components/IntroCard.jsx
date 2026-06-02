import React from 'react';
import GlassCard from './GlassCard';

const IntroCard = () => {
  return (
    <GlassCard className="glass-card p-8">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.32em] text-[#94A3B8]/90 shadow-[0_0_30px_rgba(168,85,247,0.08)]">
          Introduction
        </div>

        <div>
          <h3 className="text-3xl font-semibold tracking-tight text-white">Hi, I'm Dhivya.</h3>
          <div className="mt-6 space-y-4 text-text-secondary text-sm leading-8">
            <p>
              I am a Computer Science student passionate about building modern web applications and exploring Artificial Intelligence.
            </p>
            <p>
              I enjoy transforming ideas into meaningful digital experiences through clean code, creative problem-solving, and continuous learning.
            </p>
            <p>
              My goal is to build innovative products that combine software engineering with intelligent technologies to solve real-world problems.
            </p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default IntroCard;
