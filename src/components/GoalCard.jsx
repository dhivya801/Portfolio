import React from 'react';
import { Target } from 'lucide-react';
import GlassCard from './GlassCard';

const GoalCard = () => {
  return (
    <GlassCard className="glass-card animate-float-slow overflow-hidden p-6">
      <div className="absolute inset-x-6 top-0 h-1 rounded-full bg-gradient-to-r from-[#A855F7] via-[#38BDF8] to-[#C084FC] opacity-90 blur-xl" />
      <div className="relative space-y-5">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-[1.75rem] bg-[#A855F7]/15 text-[#A855F7] shadow-[0_0_40px_rgba(168,85,247,0.22)]">
            <Target size={26} />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#94A3B8]/90">Goal</p>
            <h3 className="text-2xl font-semibold text-white">Become an AI Engineer</h3>
          </div>
        </div>
        <p className="text-text-secondary leading-7">
          To become an AI Engineer, combining software development and artificial intelligence to create intelligent, scalable, and impactful solutions.
        </p>
      </div>
    </GlassCard>
  );
};

export default GoalCard;
