"use client";
import React, { useState } from 'react';
import Link from 'next/link';

const SPLIT_LIBRARY: Record<string, string[]> = {
  'Muscle Gain (Hypertrophy)': [
    'Day 1: Upper Body Press & Row (Bench Press 4x8, Weighted Row 4x10)',
    'Day 2: Lower Body Strength (Back Squat 4x6, Romanian Deadlift 3x10)',
    'Day 3: Push & Shoulder Volume (Incline Dumbbell Press, Overhead Press, Lateral Raises)',
    'Day 4: Pull & Posterior Chain (Lat Pulldown, Cable Row, Face Pulls)',
    'Day 5: Lower Posterior & Core (Trap-Bar Deadlift, Walking Lunges, Hanging Knee Raises)',
    'Day 6: Arms & Conditioning Sled (Curl/Extension Supersets, 20 min Zone-2 Cardio)',
  ],
  'Fat Loss (Cutting)': [
    'Day 1: Full-Body Compound + 20 min Incline Walk',
    'Day 2: Upper Circuit & Core Stability',
    'Day 3: Lower Compound & Kettlebell Swings',
    'Day 4: Zone-2 Conditioning & Mobility Flow',
    'Day 5: Push-Pull Superset + Rowing Intervals',
    'Day 6: Active Recovery & Step Goal Target (10k Steps)',
  ],
  'Endurance (Stamina)': [
    'Day 1: Tempo Conditioning + Light Full-Body Strength',
    'Day 2: Aerobic Base Erg & Core Endurance',
    'Day 3: Circuit Strength (15–20 Rep Ranges)',
    'Day 4: Interval Sprints & Recovery Stretch',
    'Day 5: Long Aerobic Session + Mobility',
    'Day 6: Unilateral Leg Work & Breathing Drills',
  ],
  'Body Recomposition': [
    'Day 1: Upper Heavy + Accessories',
    'Day 2: Lower Heavy + Posterior Chain',
    'Day 3: Active Walk & Thoracolumbar Mobility',
    'Day 4: Upper Hypertrophy & Core',
    'Day 5: Lower Hypertrophy & Conditioning',
    'Day 6: Weak-Point Accessories & Stretching',
  ],
};

export default function SplitPlannerPage() {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState('Muscle Gain (Hypertrophy)');
  const [level, setLevel] = useState('Intermediate');
  const [days, setDays] = useState(4);
  const [savedNote, setSavedNote] = useState('');
  const [result, setResult] = useState<{ program: string; duration: string; focus: string; split: string[] } | null>(null);

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      const selectedSplit = (SPLIT_LIBRARY[goal] || SPLIT_LIBRARY['Muscle Gain (Hypertrophy)']).slice(0, days);
      setResult({
        program: `${level} ${days}-Day ${goal.split(' (')[0]} Plan`,
        duration: '12 Weeks Structured Progression',
        focus: `${goal} · ${days} training days/week`,
        split: selectedSplit,
      });
    }
  };

  const handleSave = () => {
    if (result && typeof window !== 'undefined') {
      window.localStorage.setItem('neeraj_gym_saved_split', JSON.stringify(result));
      setSavedNote('Split saved locally in browser storage. Call +91 84460 64681 to review it with a coach.');
    }
  };

  return (
    <div style={{ padding: '72px 8%', minHeight: 'calc(100vh - 90px)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1 style={{ fontSize: '2.6rem', textAlign: 'center', marginBottom: '10px', fontWeight: 800 }}>
        WEEKLY <span style={{ color: 'var(--accent-electric-blue)' }}>SPLIT PLANNER</span>
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '36px', textAlign: 'center' }}>
        Select your goal, training background, and weekly availability to structure a clean 12-week routine.
      </p>

      <div className="glass-panel" style={{ width: '100%', maxWidth: '620px', padding: '36px' }}>
        {!result && step === 0 && (
          <div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '16px' }}>Step 1 of 3 — Primary Training Goal</h3>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              style={{ width: '100%', padding: '14px', background: '#0b0f17', border: '1px solid #334155', color: 'white', fontSize: '1rem', borderRadius: '6px', marginBottom: '24px' }}
            >
              <option value="Muscle Gain (Hypertrophy)">Muscle Gain (Hypertrophy)</option>
              <option value="Fat Loss (Cutting)">Fat Loss (Cutting)</option>
              <option value="Endurance (Stamina)">Endurance (Stamina)</option>
              <option value="Body Recomposition">Body Recomposition</option>
            </select>
            <button type="button" className="btn-primary" onClick={handleNext} style={{ width: '100%' }}>NEXT STEP</button>
          </div>
        )}

        {!result && step === 1 && (
          <div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '16px' }}>Step 2 of 3 — Training Experience</h3>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              style={{ width: '100%', padding: '14px', background: '#0b0f17', border: '1px solid #334155', color: 'white', fontSize: '1rem', borderRadius: '6px', marginBottom: '24px' }}
            >
              <option value="Beginner">Beginner (0–6 Months)</option>
              <option value="Intermediate">Intermediate (6–24 Months)</option>
              <option value="Advanced">Advanced Lifter (2+ Years)</option>
              <option value="Competitive">Competitive Strength Athlete</option>
            </select>
            <button type="button" className="btn-primary" onClick={handleNext} style={{ width: '100%' }}>NEXT STEP</button>
          </div>
        )}

        {!result && step === 2 && (
          <div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>Step 3 of 3 — Training Days Per Week: {days} Days</h3>
            <input
              type="range"
              min="2"
              max="6"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              style={{ width: '100%', marginBottom: '26px', accentColor: 'var(--accent-neon-red)' }}
            />
            <button type="button" className="btn-primary" onClick={handleNext} style={{ width: '100%' }}>BUILD WEEKLY SPLIT</button>
          </div>
        )}

        {result && (
          <div>
            <h2 style={{ color: 'var(--accent-neon-red)', marginBottom: '8px', fontSize: '1.2rem' }}>RECOMMENDED PROGRAM</h2>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '16px' }}>{result.program}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '6px' }}><strong>Cycle:</strong> {result.duration}</p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}><strong>Structure:</strong> {result.focus}</p>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '24px' }}>
              {result.split.map((day, idx) => (
                <li key={idx} style={{ padding: '12px 14px', background: '#0b0f17', border: '1px solid #263145', marginBottom: '8px', borderRadius: '6px', borderLeft: '4px solid var(--accent-neon-red)', fontSize: '0.94rem' }}>{day}</li>
              ))}
            </ul>
            {savedNote && <p style={{ color: 'var(--accent-electric-blue)', fontSize: '0.9rem', marginBottom: '16px' }}>{savedNote}</p>}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button type="button" className="btn-primary" onClick={handleSave} style={{ flex: 1 }}>SAVE PLAN</button>
              <Link href="/pricing" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center' }}>JOIN STUDIO</Link>
              <button type="button" className="btn-outline" onClick={() => { setStep(0); setResult(null); setSavedNote(''); }}>RESET</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
