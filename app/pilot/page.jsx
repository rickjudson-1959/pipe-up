import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import styles from './pilot.module.css';

export const metadata = {
  title: 'Pipe-Up pilot offer | Pipe-Up',
  description:
    'A 90-day paid pilot of Pipe-Up on one live project or spread for $25,000 CAD flat, invoiced at kickoff and fully credited if you sign within 30 days of the pilot ending.',
};

const OFFER = [
  '90-day paid pilot of Pipe-Up on one live project or one spread',
  '$25,000 CAD flat, invoiced at kickoff',
  '100% credited to the full per-project fee ($50K to $150K by project size) if signed within 30 days of pilot end',
  'All pilot data, reports and reconciliation results stay with you',
];

const INCLUDED = [
  'Inspector field reports, LEM reconciliation with ticket OCR, and the executive dashboard',
  'Project setup: rate cards, crews, equipment fleet and KP ranges loaded by Pipe-Up',
  'Role-based onboarding for inspectors, chiefs, admin and cost control',
  'Weekly 30-minute review of flagged variances with your project team',
];

const SUCCESS = [
  'Dollar value of billing variances flagged against independent field records',
  'Reconciliation hours per week compared with your current process',
  'Days from field ticket to reconciled, approved cost',
];

const TIMELINE = [
  {
    n: '01',
    title: 'Weeks 1 to 2',
    body: 'Setup and onboarding.',
  },
  {
    n: '02',
    title: 'Weeks 3 to 10',
    body: 'Live reporting and reconciliation.',
  },
  {
    n: '03',
    title: 'Weeks 11 to 13',
    body: 'Results report and go or no-go decision.',
  },
];

function TickList({ items }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          <span className={styles.tick} aria-hidden="true">✓</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function PilotPage() {
  return (
    <>
      <Nav />
      <main className={styles.main}>
        <div className="wrap">
          <p className="label">2027 Founding Owner Program</p>
          <h1 className={styles.h1}>Pipe-Up pilot offer</h1>
          <p className={`lead ${styles.lead}`}>
            A paid 90-day pilot on one live project or spread, so your team can
            run Pipe-Up on real field records before a full per-project commitment.
          </p>

          <section className={styles.block}>
            <h2 className={styles.h2}>The offer</h2>
            <TickList items={OFFER} />
          </section>

          <section className={styles.block}>
            <h2 className={styles.h2}>What is included</h2>
            <TickList items={INCLUDED} />
            <p className={styles.note}>
              Not included: custom integrations, extra projects, and back-loading
              of tickets from before kickoff.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.h2}>Success criteria</h2>
            <p className={styles.sub}>Agreed at kickoff</p>
            <TickList items={SUCCESS} />
          </section>

          <section className={styles.block}>
            <h2 className={styles.h2}>Timeline</h2>
            <div className={styles.steps}>
              {TIMELINE.map((step) => (
                <div key={step.n} className={styles.step}>
                  <div className={styles.num}>{step.n}</div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepBody}>{step.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.block}>
            <h2 className={styles.h2}>From you</h2>
            <p className={styles.copy}>
              A project sponsor, contractor rate sheets, daily LEMs and tickets,
              and inspectors on the app.
            </p>
          </section>

          <section className={styles.cta}>
            <p className={styles.copy}>
              Book a 20-minute walkthrough with Rick Judson,{' '}
              <a href="mailto:rjudson@pipe-up.ca">rjudson@pipe-up.ca</a>
              , to confirm the project and start date.
            </p>
            <Link href="/#contact" className="btn-primary">
              Apply for a 2027 Pilot Slot
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
