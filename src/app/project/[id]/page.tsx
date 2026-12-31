import { SITE_URL } from '@/lib/seo';
import ProjectDetailMain from '@/components/project/ProjectDetailMain';
import { Metadata } from 'next';
import { getDetail } from '@/lib/notion-detail';
import ViewTracker from '@/components/common/ViewTracker';
import {isBankProject,BANK_PROJECT_TITLE,BANK_PROJECT_DESCRIPTION} from '@/lib/public-projects';
import { notFound } from 'next/navigation';

async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const {id} = await params;
  if (!/^[0-9a-f-]{32,36}$/i.test(id)) notFound();
  if (isBankProject(id)) return <article className='px-4 sm:px-8 py-10 max-w-3xl mx-auto'><ViewTracker kind='project' id={id}/><p className='text-primary font-semibold'>금융 서비스 · 실무 프로젝트</p><h1 className='text-title mt-4 mb-6'>{BANK_PROJECT_TITLE}</h1><p className='leading-relaxed'>{BANK_PROJECT_DESCRIPTION}</p><h2 className='text-2xl font-bold mt-8 mb-4'>주요 업무</h2><ul className='list-disc pl-6 space-y-3'><li>태블릿 기반 업무 화면 및 네이티브 기능 연동</li><li>사용성 개선과 오류 분석, 앱 안정화</li><li>배포 및 운영 지원</li></ul><p className='mt-8 text-sm opacity-70'>업무 관련 내부 화면과 구성 정보는 공개하지 않습니다.</p></article>;
  const data = await getDetail(id).catch(()=>notFound());

  return (
    <div className='relative'>
      <ViewTracker kind="project" id={id}/><ProjectDetailMain data={data} id={id} />
    </div>
  );
}

export default ProjectDetailPage;

export async function generateMetadata({ params }: { params: Promise<{ id: string }>  }): Promise<Metadata> {
  const { id } = await params; // URL에서 id 파라미터 추출
  if (isBankProject(id)) return {title:BANK_PROJECT_TITLE+' | 프로젝트',description:BANK_PROJECT_DESCRIPTION,alternates:{canonical:'/project/'+id},openGraph:{title:BANK_PROJECT_TITLE,description:BANK_PROJECT_DESCRIPTION,url:SITE_URL+'/project/'+id,images:[{url:'/thumbnail.png'}]}};
  const blogData = await getDetail(id).catch(()=>null); // id를 이용해 블로그 데이터 가져오기
  const title = blogData?.block?.[id]?.value?.properties?.title?.[0]?.[0] ?? '훈모구의 프로젝트';
  const description = blogData?.block?.[id]?.value?.properties?.['nQ^=']?.[0]?.[0];
  const thumbnail = blogData?.block?.[id]?.value?.format?.page_cover;

  return {
    alternates: { canonical: `/project/${id}` },
    title: `${title} | 프로젝트`, // 가져온 데이터의 제목을 메타데이터의 타이틀로 설정
    description: description || '진행한 프로젝트 입니다.',
    openGraph: {
      title: `${title} | 훈모구의 프로젝트`,
      description: description || '진행한 프로젝트 입니다.',
      url: `${SITE_URL}/project/${id}`,
      type: 'article',
      images: [
        {
          url:
            thumbnail ||
            'https://firebasestorage.googleapis.com/v0/b/hunmok-fe31e.appspot.com/o/preview%2Fdefault-preview.webp?alt=media&token=20632868-8263-4a80-a8dc-03f60d37942a',
          width: 1700,
          height: 1000,
          alt: title,
        },
      ],
    },
  };
}
