import React from 'react';
import { GraduationCap, MapPin, Mail, Sparkles } from 'lucide-react';
import GlassCard from './GlassCard';

const ProfileCard = () => {
  return (
    <GlassCard className="glass-card overflow-hidden p-6">
      <div className="absolute inset-x-6 top-0 h-1 rounded-full bg-gradient-to-r from-[#A855F7] via-[#38BDF8] to-[#C084FC] opacity-80 blur-xl" />
      <div className="relative space-y-6">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.35em] text-[#94A3B8]/90">Profile</p>
          <h3 className="text-3xl font-semibold tracking-tight text-white">Dhivya</h3>
          <p className="text-text-secondary max-w-xl leading-7">
            A premium glassmorphism profile designed for a luxury AI engineer portfolio with polished neon edge details.
          </p>
        </div>

        <div className="grid gap-4">
          <div className="group flex items-center gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#A855F7]/40 hover:bg-white/10 hover:shadow-[0_20px_80px_rgba(168,85,247,0.15)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#A855F7]/15 text-[#A855F7] shadow-[0_0_30px_rgba(168,85,247,0.2)]">
              <Sparkles size={20} />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#94A3B8]/90">Name</p>
              <p className="text-sm text-white">Dhivya</p>
            </div>
          </div>

          <div className="group flex items-center gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#38BDF8]/40 hover:bg-white/10 hover:shadow-[0_20px_80px_rgba(56,189,248,0.15)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#38BDF8]/15 text-[#38BDF8] shadow-[0_0_30px_rgba(56,189,248,0.2)]">
              <GraduationCap size={20} />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#94A3B8]/90">Degree</p>
              <p className="text-sm text-white">B.E. Computer Science & Engineering</p>
            </div>
          </div>

          <div className="group flex items-center gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#C084FC]/40 hover:bg-white/10 hover:shadow-[0_20px_80px_rgba(192,132,252,0.15)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#C084FC]/15 text-[#C084FC] shadow-[0_0_30px_rgba(192,132,252,0.2)]">
              <MapPin size={20} />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#94A3B8]/90">Location</p>
              <p className="text-sm text-white">Rasipuram, Tamil Nadu</p>
            </div>
          </div>

          <div className="group flex items-center gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#A855F7]/40 hover:bg-white/10 hover:shadow-[0_20px_80px_rgba(168,85,247,0.15)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#A855F7]/15 text-[#A855F7] shadow-[0_0_30px_rgba(168,85,247,0.2)]">
              <Mail size={20} />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#94A3B8]/90">Email</p>
              <p className="text-sm text-white">dhivya@example.com</p>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default ProfileCard;
