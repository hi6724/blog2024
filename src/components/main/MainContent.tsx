'use client';
import AboutMe from '@/components/main/AboutMe';
import MainBlog from '@/components/main/MainBlog';
import GuestBook from '@/components/main/GuestBook';
import MainProject from '@/components/main/MainProject';
import { careerSummary, type Employment } from '@/lib/career';
import type { IBlogOverview, IListResponse, IProjectOverView } from '@/react-query/types';
import { useGuestbookCount } from '@/react-query/guestbook';
import Link from 'next/link';
import ViewTracker from '@/components/common/ViewTracker';

export function MainContent({ totalViews, totalBlogPostCnt, totalGuestbookCnt, jobs, today, projects, blogs }: {
  totalViews: number | null; totalBlogPostCnt: number | null; totalGuestbookCnt: number | null;
  jobs: Employment[]; today: string; projects?: IListResponse<IProjectOverView>; blogs?: IListResponse<IBlogOverview>;
}) {
  const { data: guestbookCount = totalGuestbookCnt } = useGuestbookCount(totalGuestbookCnt ?? undefined);
  const career = careerSummary(jobs, today);
  return <>
    <ViewTracker />
    <header className="mt-12 px-4 py-6">
      <p className="text-primary font-semibold mb-3">금융 서비스 · 웹 · 하이브리드 앱</p>
      <h1 className="font-aggro text-4xl sm:text-6xl leading-tight">프론트엔드 개발자<br/><span className="text-accent my-text-shadow">훈모구</span>입니다</h1>
      <p className="mt-5 max-w-2xl leading-relaxed">React와 Next.js를 기반으로 서비스의 사용자 경험과 성능을 개선합니다. 금융권 하이브리드 앱 개발과 운영을 경험하며 안정적인 서비스와 효율적인 개발을 고민합니다.</p>
      <div className="flex flex-wrap gap-3 mt-6"><Link href="/project" className="btn btn-primary">프로젝트 보기</Link><Link href="/blog" className="btn btn-outline">기술 블로그</Link></div>
      <div className="stats stats-vertical sm:stats-horizontal w-full mt-8 bg-base-200">
        <div className="stat"><div className="stat-title">총 실무 경력</div><div className="stat-value text-2xl">{career.total}</div><div className="stat-desc">{career.current}</div></div>
        <div className="stat"><div className="stat-title">블로그 글</div><div className="stat-value text-2xl">{totalBlogPostCnt ?? '—'}</div></div>
        <div className="stat"><div className="stat-title">총 방문</div><div className="stat-value text-2xl">{totalViews ?? '—'}</div></div>
        <div className="stat"><div className="stat-title">방명록</div><div className="stat-value text-2xl">{guestbookCount ?? '—'}</div></div>
      </div>
    </header>
    <MainProject initialData={projects} />
    <AboutMe jobs={jobs}/>
    <MainBlog initialData={blogs} />
    <GuestBook />
  </>;
}
