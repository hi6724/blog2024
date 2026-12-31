import Link from 'next/link';
import type { Employment } from '@/lib/career';

export default function AboutMe({ jobs }: { jobs: Employment[] }) {
  return <section className="my-16 px-4" aria-labelledby="career-title">
    <h2 id="career-title" className="text-title mb-6">경력</h2>
    <ol className="border-l-2 border-primary/40 ml-2 space-y-6">
      {jobs.map(job => <li key={job.start} className="relative pl-6">
        <span className="absolute -left-[7px] top-2 w-3 h-3 rounded-full bg-primary" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-xl font-bold">{job.title}</h3>
          {!job.end && <span className="badge badge-primary">재직 중</span>}
        </div>
        <p className="text-sm opacity-70">{job.start} ~ {job.end ?? '현재'}</p>
      </li>)}
    </ol>
    <Link href="/about-me" className="btn btn-outline mt-6">자기소개 자세히 보기</Link>
  </section>;
}
