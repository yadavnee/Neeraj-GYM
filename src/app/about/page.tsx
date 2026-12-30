"use client";
import React from 'react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div style={{ padding: '72px 8%', minHeight: 'calc(100vh - 90px)' }}>
      <h1 style={{ fontSize: '2.8rem', marginBottom: '20px', fontWeight: 800 }}>
        ABOUT <span style={{ color: 'var(--accent-neon-red)' }}>NEERAJ GYM</span>
      </h1>
      <div className="glass-panel" style={{ padding: '36px', maxWidth: '820px' }}>
        <h2 style={{ fontSize: '1.5rem', color: 'var(--accent-electric-blue)', marginBottom: '14px' }}>
          Structured Strength &amp; Conditioning Studio in Mumbai
        </h2>
        <p style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Neeraj Gym combines disciplined barbell training, progressive overload programming, and clear workout tracking
          for lifters across Mumbai. Instead of guesswork routines, every member follows a weekly training split, logs
          sets cleanly, and receives practical nutrition and recovery guidance.
        </p>
        <div style={{ borderTop: '1px solid #263145', paddingTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', fontSize: '0.95rem', color: '#cbd5e1' }}>
          <div>
            <div style={{ color: 'var(--accent-neon-red)', fontWeight: 700, marginBottom: '4px' }}>Founder &amp; Developer</div>
            <div>Neeraj Yadav (B.Sc. CS, Thakur College, Mumbai)</div>
          </div>
          <div>
            <div style={{ color: 'var(--accent-neon-red)', fontWeight: 700, marginBottom: '4px' }}>Direct Contact</div>
            <div>+91 84460 64681 · neerajjyadavv11@gmail.com</div>
          </div>
        </div>
        <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link href="/pricing" className="btn-primary">View Membership Plans</Link>
          <Link href="/trainers" className="btn-outline">Meet Our Coaches</Link>
        </div>
      </div>
    </div>
  );
}
