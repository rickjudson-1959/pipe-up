import Link from 'next/link';
import styles from './FoundingOwner.module.css';

const BENEFITS = [
  'Full project deployment, from inspector field reports and LEM reconciliation to executive dashboards and project handover.',
  'Direct onboarding and field-workflow setup with our founding team.',
  'Priority on tailoring workflows to your spread.',
  'Founding-partner terms locked in exchange for structured feedback and a post-project reference.',
];

export default function FoundingOwner() {
  return (
    <section id="founding" className={`sec alt ${styles.section}`}>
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
        <Link href="#contact" className="btn-primary">
          Apply for a 2027 Pilot Slot
        </Link>
      </div>
    </section>
  );
}
