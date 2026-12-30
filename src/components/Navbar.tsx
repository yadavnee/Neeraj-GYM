"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="navbar-container" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '18px 8%',
      background: 'var(--bg-glass)',
      borderBottom: '1px solid #263145',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="logo" style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '1.5rem',
        fontWeight: 800,
        letterSpacing: '1.5px'
      }}>
        <Link href="/">
          NEERAJ <span style={{ color: 'var(--accent-neon-red)' }}>GYM</span>
        </Link>
      </div>
      <div className="nav-links" style={{
        display: 'flex',
        gap: '28px',
        fontWeight: 600,
        fontSize: '0.9rem'
      }}>
        <Link href="/about" style={{ color: pathname === '/about' ? 'var(--accent-neon-red)' : '#cbd5e1', textTransform: 'uppercase', letterSpacing: '0.8px' }}>About</Link>
        <Link href="/services" style={{ color: pathname === '/services' ? 'var(--accent-neon-red)' : '#cbd5e1', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Services</Link>
        <Link href="/trainers" style={{ color: pathname === '/trainers' ? 'var(--accent-neon-red)' : '#cbd5e1', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Trainers</Link>
        <Link href="/pricing" style={{ color: pathname === '/pricing' ? 'var(--accent-neon-red)' : '#cbd5e1', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Plans</Link>
        <Link href="/ai-coach" style={{ color: pathname === '/ai-coach' ? 'var(--accent-neon-red)' : 'var(--accent-electric-blue)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Split Planner</Link>
      </div>
      <div className="nav-actions" style={{ display: 'flex', gap: '12px' }}>
        <Link href="/login" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', fontSize: '0.85rem', padding: '9px 18px' }}>Log In</Link>
        <Link href="/pricing" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', fontSize: '0.85rem', padding: '9px 18px' }}>Join Now</Link>
      </div>
    </nav>
  );
}
