// /admin/surveys/kids-church - the Kids Church Parent Feedback Survey replies.
//
// Server-rendered and session-guarded, same login as the campaign ledger and
// the First Visit inbox. Every question below is copied from the form a parent
// fills in (app/kids-church-survey/page.jsx), word for word, in the order the
// form asks them, so a reply is never read against a shortened prompt.
//
// The form asks for no name and no contact details, so a row here is one
// anonymous parent. Six columns in the model (futureTopics, parentSupport,
// wantsResources, resourceTypes, additionalComments and interestedInServing)
// are never collected by the live form, so they are not shown.

import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { readAdminSession } from '../../../../lib/pledge/session';
import { prisma } from '../../../../lib/prisma';
import SurveyTabs from '../../../../components/Admin/SurveyTabs';
import styles from '../surveys.module.css';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Kids Church Survey • Admin',
  robots: { index: false, follow: false },
};

// `scale: true` marks the four Likert statements and the overall rating, which
// the database stores as a whole number from 1 to 5.
const QUESTIONS = [
  { field: 'childAgeGroup', label: "Child's Age Group", scale: false },
  { field: 'attendanceFrequency', label: 'How often does your child attend Kids Church?', scale: false },
  { field: 'enjoyAttending', label: 'My child enjoys attending Kids Church.', scale: true },
  { field: 'talksAboutLearning', label: 'My child talks about what they learned in Kids Church at home.', scale: true },
  { field: 'spiritualGrowth', label: 'I can see spiritual growth in my child through their involvement in Kids Church.', scale: true },
  { field: 'feelsSafe', label: 'My child feels safe and cared for in Kids Church.', scale: true },
  { field: 'teamCommunication', label: 'Our Kids Church team communicates clearly and effectively with parents.', scale: true },
  { field: 'doingWell', label: 'What area of Kids Church do you think we do particularly well?', scale: false },
  { field: 'areasToImprove', label: 'Which areas would you like us to improve on?', scale: false },
  { field: 'overallRating', label: 'Overall Rating of Our Kids Church Ministry', scale: true },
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

export default async function KidsChurchSurveyAdmin() {
  const session = await readAdminSession();
  if (!session) redirect('/admin/login');

  const responses = await prisma.kidsChurchSurvey.findMany({
    orderBy: { createdAt: 'desc' },
    take: 500,
  });

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <SurveyTabs active="kids-church" />
        <header className={styles.header}>
          <p className={styles.eyebrow}>Admin</p>
          <h1 className={styles.title}>Kids Church Parent Feedback Survey</h1>
          <p className={styles.lede}>
            {responses.length === 0
              ? 'No responses yet.'
              : `${responses.length} ${responses.length === 1 ? 'response' : 'responses'}, newest first.`}{' '}
            Parents are not asked for a name or contact. The statements and the overall rating are
            scored from 1 to 5.
          </p>
          <div className={styles.actions}>
            <a className={styles.button} href="/api/admin/kids-survey-export">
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
            Responses appear here as soon as a parent submits the form on the Kids Church Survey
            page. Each one is also emailed to the office.
          </p>
        ) : (
          <ol className={styles.list}>
            {responses.map((response) => {
              const answers = QUESTIONS.map((q) => {
                const raw = response[q.field];
                let value = '';
                if (q.scale) {
                  value = typeof raw === 'number' ? `${raw} / 5` : '';
                } else {
                  value = typeof raw === 'string' ? raw.trim() : '';
                }
                return { label: q.label, value };
              }).filter((a) => a.value);

              return (
                <li key={response.id} className={styles.card}>
                  <p className={styles.received}>
                    <time dateTime={response.createdAt.toISOString()}>
                      {formatReceived(response.createdAt)}
                    </time>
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
