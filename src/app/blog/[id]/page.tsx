import { SITE_URL } from '@/lib/seo';
import BlogDetailMain from '@/components/blog/BlogDetailMain';
import { Metadata } from 'next';
import {isBankProject} from '@/lib/public-projects';
import { getDetail } from '@/lib/notion-detail';
import ViewTracker from '@/components/common/ViewTracker';
import { notFound } from 'next/navigation';

async function BlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const {id} = await params;
  if (isBankProject(id) || !/^[0-9a-f-]{32,36}$/i.test(id)) notFound();
  const data = await getDetail(id).catch(()=>notFound());
  return <><ViewTracker kind="blog" id={id}/><BlogDetailMain data={data} id={id}/></>;
}

export default BlogDetailPage;

export async function generateMetadata({ params }: { params: Promise<{ id: string }>  }): Promise<Metadata> {
  const { id } = await params; // URL에서 id 파라미터 추출
  if (isBankProject(id)) notFound();
  const blogData = await getDetail(id).catch(()=>null); // id를 이용해 블로그 데이터 가져오기
  const title = blogData?.block?.[id]?.value?.properties?.title?.[0]?.[0] ?? '훈모구의 블로그 포스트';
  const description = blogData?.block?.[id]?.value?.properties?.['nQ^=']?.[0]?.[0];
  const thumbnail = blogData?.block?.[id]?.value?.format?.page_cover;

  return {
    alternates: { canonical: `/blog/${id}` },
    title: `${title} | 블로그`, // 가져온 데이터의 제목을 메타데이터의 타이틀로 설정
    description: description || `${title} | 블로그`,
    openGraph: {
      title: `${title} | 블로그`, // 가져온 데이터의 제목을 메타데이터의 타이틀로 설정
      description: description || `${title} | 블로그`,
      url: `${SITE_URL}/blog/${id}`,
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
