export type Employment = { title: string; start: string; end?: string | null };

// Public employment dates from the site's Notion career timeline; used only if unavailable.
export const fallbackEmployment: Employment[] = [
  { title: 'KB국민은행', start: '2024-12-26' },
  { title: '티맥스핀테크', start: '2023-08-01', end: '2024-10-18' },
];

export function completedMonths(start: string, end: string) {
  const [sy, sm, sd] = start.split('-').map(Number);
  const [ey, em, ed] = end.split('-').map(Number);
  return Math.max(0, (ey - sy) * 12 + em - sm - (ed < sd ? 1 : 0));
}

export function formatMonths(months: number) {
  return [Math.floor(months / 12) ? `${Math.floor(months / 12)}년` : '', months % 12 || months === 0 ? `${months % 12}개월` : ''].filter(Boolean).join(' ');
}

export function careerSummary(jobs: Employment[], today: string) {
  const sorted = jobs.filter(job => job.start <= today).sort((a,b) => b.start.localeCompare(a.start));
  const totalMonths = sorted.reduce((sum, job) => sum + completedMonths(job.start, job.end && job.end < today ? job.end : today), 0);
  const current = sorted.find(job => !job.end || job.end >= today);
  return { total: formatMonths(totalMonths), current: current ? `${current.title} · ${formatMonths(completedMonths(current.start, today))}` : null };
}
