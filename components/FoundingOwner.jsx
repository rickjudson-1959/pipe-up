import Link from 'next/link';
import styles from './FoundingOwner.module.css';

const BENEFITS = [
  'A paid 90-day pilot on one live project or spread for $25,000 CAD flat, covering inspector field reports, LEM reconciliation with ticket OCR, and the executive dashboard.',
  'Project setup and role-based onboarding handled by our founding team.',
  'A weekly review of flagged variances with your project team.',
  'The full pilot fee credited to your per-project fee if you sign within 30 days of the pilot ending.',
  'Founding-partner terms locked in exchange for structured feedback and a post-project reference.',
];

export default function FoundingOwner() {
  return (
    <section id="founding" className="sec alt">
      <div className="wrap">
        <p className="label">2027 Founding Owner Program</p>
        <h2 className="h2">
          Built for major pipeline spreads. Open to three owner projects for 2027.
        </h2>
        <p className={`lead ${styles.lead}`}>
          Pipe-Up is an invite-only digital oversight platform for pipeline owner
          organizations. Because we configure and support every spread hands-on,
          we cap our 2027 Founding Owner Program at three funded builds.
        </p>
        <p className={styles.gets}>What founding owners get:</p>
        <ul className={styles.list}>
          {BENEFITS.map((item) => (
            <li key={item} className={styles.item}>
              <span className={styles.tick} aria-hidden="true">✓</span>
              {item}
            </li>
          ))}
        </ul>
        <p className={styles.price}>
          Pilot: $25,000 CAD flat, invoiced at kickoff. 100% credited to your
          per-project fee if you sign within 30 days of the pilot ending.
        </p>
        <div className={styles.actions}>
          <Link href="#contact" className="btn-primary">
            Apply for a 2027 Pilot Slot
          </Link>
          <Link href="/pilot" className={styles.offerLink}>
            See the full pilot offer
          </Link>
        </div>
      </div>
    </section>
  );
}
