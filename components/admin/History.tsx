'use client';

import styles from './admin.module.scss';
import { Notice } from './Notice';
import { useList } from './useList';

interface Entry {
  id: string;
  createdAt: string;
  actor: string;
  action: string;
  target: string;
}

export function History() {
  const { data, error } = useList<Entry[]>('/audit');
  return (
    <section>
      <h1 className={styles.adminTitle}>History</h1>
      <Notice message={error ? { text: error, bad: true } : null} />
      <div className={styles.adminTableBox} tabIndex={0} role="group" aria-label="Last 100 actions">
        <table className={styles.adminTable}>
          <thead>
            <tr>
              {['When', 'Who', 'What', 'Details'].map((title) => (
                <th key={title} scope="col" className={styles.adminCell}>
                  {title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.map((entry) => (
              <tr key={entry.id}>
                <td className={styles.adminCell}>{new Date(entry.createdAt).toLocaleString('en-GB')}</td>
                <td className={styles.adminCell}>{entry.actor}</td>
                <td className={styles.adminCell}>{entry.action}</td>
                <td className={styles.adminCell}>{entry.target}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
