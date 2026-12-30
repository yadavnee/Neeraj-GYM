"use client";
import React, { useState } from 'react';
import Link from 'next/link';

const plans = [
  { name: 'Standard Floor', price: '₹1,499/mo', features: ['Full Gym Floor Access', 'Locker & Shower Facilities', 'Introductory Form Orientation'], color: 'var(--text-primary)' },
  { name: 'Pro Coaching', price: '₹2,999/mo', features: ['Extended Studio Hours', 'Custom Weekly Split Review', 'Bi-Weekly Progress Assessment'], color: 'var(--accent-electric-blue)', popular: true },
  { name: 'Personal 1-on-1', price: '₹5,499/mo', features: ['Dedicated Floor Coach', 'Macro & Meal Planning Support', 'Recovery & Mobility Sessions'], color: 'var(--accent-gold)' },
];

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <div style={{ padding: '72px 8%', minHeight: 'calc(100vh - 90px)' }}>
      <h1 style={{ fontSize: '2.8rem', textAlign: 'center', marginBottom: '12px', fontWeight: 800 }}>
        MEMBERSHIP <span style={{ color: 'var(--accent-neon-red)' }}>PLANS</span>
      </h1>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '48px' }}>
        Transparent Mumbai studio memberships with zero hidden fees. Call +91 84460 64681 for a trial pass.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '24px' }}>
        {plans.map((p, i) => (
          <div
            key={i}
            className="glass-panel"
            style={{
              width: '320px',
              padding: '36px 30px',
              textAlign: 'center',
              border: p.popular ? '2px solid var(--accent-electric-blue)' : '1px solid #263145',
            }}
          >
            {p.popular && (
              <span style={{ background: 'var(--accent-electric-blue)', color: '#0b0f17', padding: '4px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800, marginBottom: '16px', display: 'inline-block' }}>
                RECOMMENDED
              </span>
            )}
            <h3 style={{ fontSize: '1.6rem', color: p.color, marginBottom: '12px' }}>{p.name}</h3>
            <div style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '26px' }}>{p.price}</div>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '30px', textAlign: 'left' }}>
              {p.features.map((f, j) => (
                <li key={j} style={{ padding: '11px 0', borderBottom: '1px solid #263145', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  ✓ {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setSelectedPlan(p.name)}
              className={p.popular ? 'btn-primary' : 'btn-outline'}
              style={{ width: '100%' }}
            >
              {selectedPlan === p.name ? 'SELECTED' : 'SELECT PLAN'}
            </button>
          </div>
        ))}
      </div>

      {selectedPlan && (
        <div className="glass-panel" style={{ maxWidth: '640px', margin: '36px auto 0 auto', padding: '24px', textAlign: 'center' }}>
          <p style={{ color: '#f8fafc', fontWeight: 700, marginBottom: '8px' }}>
            Selected: {selectedPlan}
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '16px' }}>
            Sign in to activate your membership or call Neeraj Yadav at +91 84460 64681 to schedule your first session.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/login" className="btn-primary">Continue to Member Portal</Link>
            <a href="tel:+918446064681" className="btn-outline">Call +91 84460 64681</a>
          </div>
        </div>
      )}
    </div>
  );
}
