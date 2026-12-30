"use client";
import React from 'react';
import Link from 'next/link';
import { Dumbbell, Activity, Shield, Calendar } from 'lucide-react';

const services = [
  { title: 'Strength & Hypertrophy', desc: 'Coached compound lifting blocks covering squat, bench press, deadlift, and progressive volume.', icon: <Dumbbell size={36} color="var(--accent-neon-red)" />, href: '/pricing' },
  { title: 'Performance Tracking', desc: 'Weekly check-ins tracking working weights, body composition, and session consistency.', icon: <Activity size={36} color="var(--accent-electric-blue)" />, href: '/dashboard' },
  { title: 'Mobility & Recovery', desc: 'Guided warm-up drills, joint stability protocols, and post-session conditioning routines.', icon: <Shield size={36} color="var(--accent-gold)" />, href: '/trainers' },
  { title: 'Custom Split Planner', desc: 'Build a structured 2-to-6 day weekly routine matched to your experience level and schedule.', icon: <Calendar size={36} color="var(--accent-electric-blue)" />, href: '/ai-coach' },
];

export default function ServicesPage() {
  return (
    <div style={{ padding: '72px 8%', minHeight: 'calc(100vh - 90px)' }}>
      <h1 style={{ fontSize: '2.8rem', marginBottom: '12px', fontWeight: 800 }}>
        STUDIO <span style={{ color: 'var(--accent-electric-blue)' }}>SERVICES</span>
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '640px' }}>
        Practical floor coaching, structured progression, and recovery support tailored to steady long-term results.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
        {services.map((s, i) => (
          <Link key={i} href={s.href} className="glass-panel" style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>{s.icon}</div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>{s.title}</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' }}>{s.desc}</p>
            <span style={{ color: 'var(--accent-neon-red)', fontWeight: 700, fontSize: '0.85rem', marginTop: 'auto' }}>Explore →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
