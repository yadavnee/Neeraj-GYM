"use client";
import React from 'react';
import Link from 'next/link';

const trainers = [
  { name: 'Neeraj Yadav', initials: 'NY', role: 'Founder & Strength Lead', ext: 'Powerlifting & Hypertrophy', badge: 'LEAD' },
  { name: 'Rohan Mehta', initials: 'RM', role: 'Conditioning Specialist', ext: 'Athletic Agility & HIIT', badge: 'SENIOR' },
  { name: 'Vikram Nair', initials: 'VN', role: 'Mobility & Rehab Coach', ext: 'Posture & Joint Stability', badge: 'COACH' },
  { name: 'Ananya Kulkarni', initials: 'AK', role: 'Nutrition & Core Coach', ext: 'Body Recomposition', badge: 'COACH' },
];

export default function TrainersPage() {
  return (
    <div style={{ padding: '72px 8%', minHeight: 'calc(100vh - 90px)' }}>
      <h1 style={{ fontSize: '2.8rem', marginBottom: '12px', fontWeight: 800 }}>
        COACHING <span style={{ color: 'var(--accent-neon-red)' }}>TEAM</span>
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>
        Work directly with Mumbai floor coaches for form feedback, session scheduling, and program reviews.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
        {trainers.map((t, i) => (
          <div
            key={i}
            className="glass-panel"
            style={{ padding: '28px', textAlign: 'center', position: 'relative' }}
          >
            <div style={{ position: 'absolute', top: '14px', right: '14px', background: '#1e293b', border: '1px solid #334155', color: 'var(--accent-neon-red)', padding: '3px 9px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700 }}>
              {t.badge}
            </div>
            <div style={{
              width: '88px',
              height: '88px',
              background: '#1e293b',
              borderRadius: '50%',
              margin: '0 auto 18px auto',
              border: '2px solid var(--accent-neon-red)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 800,
              color: '#f8fafc',
            }}>
              {t.initials}
            </div>

            <h3 style={{ fontSize: '1.35rem', marginBottom: '6px' }}>{t.name}</h3>
            <p style={{ color: 'var(--accent-electric-blue)', fontWeight: 600, fontSize: '0.92rem', marginBottom: '6px' }}>{t.role}</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Focus: {t.ext}</p>
            <Link
              href="/pricing"
              className="btn-outline"
              style={{ marginTop: '20px', width: '100%', fontSize: '0.82rem', display: 'inline-block' }}
            >
              BOOK SESSION
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
