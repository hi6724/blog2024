import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/seo';
import { MainContent } from '@/components/main/MainContent';
import { readAboutMe } from '@/lib/about-me';
import { fallbackEmployment } from '@/lib/career';
import { readTotal, readPosts } from '@/lib/notion-views';
import { guestbookCount } from '@/lib/guestbook';
import { listProjects } from '@/lib/list-project';
import { listBlogs } from '@/lib/list-blog';
export const revalidate=300;
export default async function Main() {
  const [totalViews,totalBlogPostCnt,totalGuestbookCnt,about,projects,blogs] = await Promise.all([
    readTotal().catch(()=>null),readPosts().catch(()=>null),guestbookCount().catch(()=>null),
    readAboutMe().catch(()=>null),listProjects({page_size:3}).catch(()=>undefined),listBlogs({page_size:6}).catch(()=>undefined)
  ]);
  const employment=about?.filter((row:any)=>row.date?.start && row.tags?.some((tag:any)=>tag.name==='job')).map((row:any)=>({title:row.title,start:row.date.start,end:row.date.end}));
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  return <MainContent totalViews={totalViews} totalBlogPostCnt={totalBlogPostCnt} totalGuestbookCnt={totalGuestbookCnt}
    jobs={employment?.length ? employment : fallbackEmployment} today={today} projects={projects} blogs={blogs}/>;
}

export const metadata: Metadata = {
  title: '훈모구 | 프론트엔드 개발 블로그와 포트폴리오',
  description: '프론트엔드 개발자 훈모구의 기술 블로그와 포트폴리오입니다. 금융 서비스, 하이브리드 앱, React와 Next.js 개발 경험을 공유합니다.',
  alternates: { canonical: '/' },
  openGraph: {
    title: '훈모구 | 프론트엔드 개발 블로그와 포트폴리오',
    description: '금융 서비스, 하이브리드 앱, React와 Next.js 개발 경험을 공유합니다.',
    url: SITE_URL,
    type: 'website',
    locale: 'ko_KR',
    siteName: '훈모구',
    images: [{ url: '/thumbnail.png', alt: '훈모구 블로그와 포트폴리오' }],
  },
};
