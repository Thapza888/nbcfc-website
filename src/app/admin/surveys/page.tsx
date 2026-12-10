// /admin/surveys - the First Visit Survey responses.
//
// One of two survey inboxes; the Kids Church one sits at
// /admin/surveys/kids-church and the tab strip moves between them.
//
// Server-rendered and session-guarded, same login as the campaign ledger.
// Each row is anonymous by design: the survey never asks for a name or
// contact, so the page shows the four answers, when it arrived, and the page
// it came from. CSV download is the same data for a meeting or a spreadsheet.
// The four questions are printed exactly as the form asks them.

import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { readAdminSession } from '../../../lib/pledge/session';
import { prisma } from '../../../lib/prisma';
import SurveyTabs from '../../../components/Admin/SurveyTabs';
import styles from './surveys.module.css';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'First Visit Survey • Admin',
  robots: { index: false, follow: false },
};

// The four questions, verbatim from the form a visitor fills in
// (views/Visit/ExperienceSurveyModal.jsx). The admin prints the question the
// person actually answered, not a shorter version of it, so a reply can never
// be misread against the wrong prompt. CSV headers use the same strings.
const QUESTIONS = [
  { field: 'improve', label: 'What’s one thing we could do better?' },
  { field: 'enjoy', label: 'What did you enjoy most about your experience with us?' },
  { field: 'comeback', label: 'What would make you want to come back?' },
  { field: 'extra', label: 'Anything else you’d like to add?' },
] as const;

function formatReceived(date: Date) {
  return date.toLocaleString('en-ZA', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Africa/Johannesburg',
  });
}

export default async function SurveysAdmin() {
  const session = await readAdminSession();
  if (!session) redirect('/admin/login');

  const responses = await prisma.experienceSurvey.findMany({
    orderBy: { createdAt: 'desc' },
    take: 500,
  });

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <SurveyTabs active="first-visit" />
        <header className={styles.header}>
          <p className={styles.eyebrow}>Admin</p>
          <h1 className={styles.title}>First Visit Survey</h1>
          <p className={styles.lede}>
            {responses.length === 0
              ? 'No responses yet.'
              : `${responses.length} ${responses.length === 1 ? 'response' : 'responses'}, newest first.`}{' '}
            These are anonymous. The survey does not ask for a name or contact.
          </p>
          <div className={styles.actions}>
            <a className={styles.button} href="/api/admin/survey-export">
              Download CSV
            </a>
            <Link className={styles.link} href="/admin/pledge">
              Campaign ledger
            </Link>
            <Link className={styles.link} href="/admin/status">
              Website health
            </Link>
          </div>
        </header>

        {responses.length === 0 ? (
          <p className={styles.empty}>
            Responses appear here as soon as someone completes the survey on the Plan Your Visit page.
            Anything submitted before this page existed is only in the admin@nbcfc.org.za inbox.
          </p>
        ) : (
          <ol className={styles.list}>
            {responses.map((response) => {
              const answers = QUESTIONS.map((q) => ({
                label: q.label,
                value: (response[q.field] || '').trim(),
              })).filter((a) => a.value);

              return (
                <li key={response.id} className={styles.card}>
                  <p className={styles.received}>
                    <time dateTime={response.createdAt.toISOString()}>
                      {formatReceived(response.createdAt)}
                    </time>
                    {response.pageUrl && (
                      <span className={styles.pageUrl}>{response.pageUrl.replace(/^https?:\/\/[^/]+/, '')}</span>
                    )}
                  </p>
                  {answers.length === 0 ? (
                    <p className={styles.answer}>No answers recorded.</p>
                  ) : (
                    <dl className={styles.answers}>
                      {answers.map((answer) => (
                        <div key={answer.label} className={styles.answerRow}>
                          <dt className={styles.question}>{answer.label}</dt>
                          <dd className={styles.answer}>{answer.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </main>
  );
}
