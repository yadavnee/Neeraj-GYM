import React from 'react';
import { getSession } from '../../lib/actions';
import { redirect } from 'next/navigation';
import prisma from '../../lib/prisma';
import Link from 'next/link';

export default async function DashboardPage() {
  const sessionUser = await getSession();
  if (!sessionUser) {
    redirect('/login');
  }

  const bookings = await prisma.booking.findMany({
    where: { userId: sessionUser.id },
    orderBy: { date: 'asc' }
  });

  return (
    <div style={{ padding: '72px 8%', minHeight: 'calc(100vh - 90px)' }}>
      <h1 style={{ fontSize: '2.6rem', marginBottom: '36px', fontWeight: 800 }}>
        WELCOME, <span style={{ textTransform: 'uppercase', color: 'var(--accent-electric-blue)' }}>{sessionUser.name}</span>
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
        <div className="glass-panel" style={{ padding: '28px' }}>
          <h3 style={{ fontSize: '1.35rem', marginBottom: '18px', color: 'var(--accent-neon-red)' }}>YOUR SESSIONS</h3>
          {bookings.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {bookings.map((b: { id: string; className: string; date: Date; status: string }) => (
                <li key={b.id} style={{ padding: '12px', background: '#0b0f17', border: '1px solid #263145', marginBottom: '8px', borderRadius: '6px', borderLeft: '4px solid var(--accent-electric-blue)' }}>
                  <strong>{b.className}</strong>
                  <br />
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{new Date(b.date).toLocaleDateString()} - {b.status}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: 'var(--text-secondary)' }}>No active sessions scheduled yet.</p>
          )}
          <Link href="/trainers" className="btn-outline" style={{ marginTop: '20px', width: '100%', fontSize: '0.85rem', display: 'inline-block', textAlign: 'center' }}>
            BOOK FLOOR SESSION
          </Link>
        </div>

        <div className="glass-panel" style={{ padding: '28px' }}>
          <h3 style={{ fontSize: '1.35rem', marginBottom: '18px', color: 'var(--accent-electric-blue)' }}>WEEKLY WORKOUT SPLIT</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>Build or adjust your 12-week training split based on goal and schedule.</p>
          <Link href="/ai-coach" className="btn-primary" style={{ width: '100%', display: 'inline-block', textAlign: 'center' }}>
            OPEN SPLIT PLANNER
          </Link>
        </div>
      </div>
    </div>
  );
}
