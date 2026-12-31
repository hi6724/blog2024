'use client';
import { useBlogOverviewList } from '@/react-query/blog';
import type { IBlogOverview,IListResponse } from '@/react-query/types';
import Link from 'next/link';
import BlogList from '../blog/BlogList';
export default function MainBlog({initialData}:{initialData?:IListResponse<IBlogOverview>}) {
  const {data,isPending,isError}=useBlogOverviewList({page_size:6,sort:'descending'},initialData);
  return <section className="my-12 px-4"><h2 className="text-title mb-6">최근 블로그</h2>
  {isPending && <p role="status">글을 불러오는 중입니다.</p>}{isError && <p role="alert">글을 불러오지 못했습니다.</p>}
  {data?.pages[0]?.results && <BlogList blogItems={data.pages[0].results}/>}
  <Link href="/blog" className="btn btn-outline mt-6">모든 블로그 보기</Link></section>;
}
