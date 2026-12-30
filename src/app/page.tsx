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
          <h2 className={styles.heroSub}>STRENGTH &amp; CONDITIONING HUB</h2>
          <h1 className={styles.heroTitle}>
            ELEVATE YOUR <br />
            <span className="text-glow-red" style={{ color: 'var(--accent-neon-red)' }}>PERFORMANCE</span>
          </h1>
          <p className={styles.heroDesc}>
            Interactive 3D equipment showcase, structured weekly split planning, and Prisma-backed training session booking.
          </p>
          <div className={styles.heroActions}>
            <Link href="/pricing" className="btn-primary">START MEMBERSHIP</Link>
            <Link href="/ai-coach" className="btn-outline">WORKOUT PLANNER</Link>
          </div>
          
          <div className={styles.statsContainer}>
            <div className={`glass-panel ${styles.statBox}`}>
              <h3>10K+</h3>
              <p>Active Members</p>
            </div>
            <div className={`glass-panel ${styles.statBox}`}>
              <h3>50+</h3>
              <p>Elite Trainers</p>
            </div>
            <div className={`glass-panel ${styles.statBox}`}>
              <h3>1M+</h3>
              <p>Calories Burned</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
