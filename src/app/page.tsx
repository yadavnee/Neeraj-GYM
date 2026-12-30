import styles from "./page.module.css";
import Link from 'next/link';
import Hero3D from '../components/Hero3D';

export default function Home() {
  return (
    <div className={styles.container}>
      {/* 3D Background Canvas Placeholder */}
      <div className={styles.canvasContainer}>
        <Hero3D />
      </div>

      <main className={styles.main}>
        <section className={styles.hero}>
          <h2 className={styles.heroSub}>STRENGTH &amp; CONDITIONING STUDIO · MUMBAI</h2>
          <h1 className={styles.heroTitle}>
            ELEVATE YOUR <br />
            <span style={{ color: 'var(--accent-neon-red)' }}>PERFORMANCE</span>
          </h1>
          <p className={styles.heroDesc}>
            Structured weekly training splits, progressive strength blocks, and coached floor sessions tailored for steady athletic progress.
          </p>
          <div className={styles.heroActions}>
            <Link href="/pricing" className="btn-primary">START MEMBERSHIP</Link>
            <Link href="/ai-coach" className="btn-outline">WORKOUT PLANNER</Link>
          </div>
          
          <div className={styles.statsContainer}>
            <div className={`glass-panel ${styles.statBox}`}>
              <h3>05:30–22:30</h3>
              <p>Daily Floor Hours</p>
            </div>
            <div className={`glass-panel ${styles.statBox}`}>
              <h3>4 Coaches</h3>
              <p>Strength &amp; Mobility</p>
            </div>
            <div className={`glass-panel ${styles.statBox}`}>
              <h3>2–6 Days</h3>
              <p>Custom Weekly Splits</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
