'use client';

import { useState } from 'react';
import styles from './Contact.module.css';

const ROLES = [
  'VP / Director',
  'Construction Manager',
  'Chief Inspector',
  "Owner's Engineer",
  'Project Manager',
  'Other',
];

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    company: '', role: '', message: '',
    buildWindow: '', ownerSponsor: '', oversightHeadache: '',
  });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className={`sec ${styles.section}`}>
      <div className="wrap">
        <div className={styles.inner}>
          <p className={`label ${styles.centered}`}>2027 Founding Owner Program</p>
          <div className={styles.card}>
            {status === 'success' ? (
              <div className={styles.success}>
                <div className={styles.successIcon}>✓</div>
                <h3>Application received</h3>
                <p>We&apos;ll be in touch within one business day.</p>
              </div>
            ) : (
              <>
                <h2 className={styles.cardTitle}>Apply for a 2027 Pilot Slot</h2>
                <p className={styles.cardSub}>
                  Tell us about your project and we&apos;ll review your application
                  within one business day.
                </p>
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.row}>
                    <div className={styles.fg}>
                      <label htmlFor="firstName">First name</label>
                      <input id="firstName" name="firstName" type="text" placeholder="John" value={form.firstName} onChange={handleChange} required />
                    </div>
                    <div className={styles.fg}>
                      <label htmlFor="lastName">Last name</label>
                      <input id="lastName" name="lastName" type="text" placeholder="Doe" value={form.lastName} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className={styles.fg}>
                    <label htmlFor="email">Work email</label>
                    <input id="email" name="email" type="email" placeholder="you@company.com" value={form.email} onChange={handleChange} required />
                  </div>
                  <div className={styles.row}>
                    <div className={styles.fg}>
                      <label htmlFor="company">Company</label>
                      <input id="company" name="company" type="text" placeholder="Your Company Name" value={form.company} onChange={handleChange} required />
                    </div>
                    <div className={styles.fg}>
                      <label htmlFor="role">Your role</label>
                      <select id="role" name="role" value={form.role} onChange={handleChange}>
                        <option value="">Select your role</option>
                        {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className={styles.fg}>
                    <label htmlFor="buildWindow">Expected build window and approximate spread size</label>
                    <input id="buildWindow" name="buildWindow" type="text" placeholder="e.g. Q2 2027, 40 km NPS 24" value={form.buildWindow} onChange={handleChange} required />
                  </div>
                  <div className={styles.fg}>
                    <label htmlFor="ownerSponsor">Who is the owner-side sponsor for the project?</label>
                    <input id="ownerSponsor" name="ownerSponsor" type="text" placeholder="Name and role" value={form.ownerSponsor} onChange={handleChange} required />
                  </div>
                  <div className={styles.fg}>
                    <label htmlFor="oversightHeadache">What was your biggest oversight headache on the last build?</label>
                    <textarea id="oversightHeadache" name="oversightHeadache" placeholder="Tickets, LEMs, field records, reporting..." value={form.oversightHeadache} onChange={handleChange} rows={3} required />
                  </div>
                  <div className={styles.fg}>
                    <label htmlFor="message">Tell us about your project (optional)</label>
                    <textarea id="message" name="message" placeholder="Contract type, project scale, current oversight challenges..." value={form.message} onChange={handleChange} rows={4} />
                  </div>
                  {status === 'error' && (
                    <p className={styles.error}>
                      Something went wrong — email us at{' '}
                      <a href="mailto:rjudson@protonmail.com">rjudson@protonmail.com</a>
                    </p>
                  )}
                  <button type="submit" className={styles.submit} disabled={status === 'submitting'}>
                    {status === 'submitting' ? 'Sending...' : 'Submit application →'}
                  </button>
                </form>
                <p className={styles.note}>No spam. No sales calls without permission. We respond within one business day.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
