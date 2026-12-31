'use client';
import BlogList from '@/components/blog/BlogList';
import { useBlogOverviewList, useBlogTags } from '@/react-query/blog';
import type {IBlogOverview,IListResponse} from '@/react-query/types';
import { useState, useDeferredValue } from 'react';
export default function BlogMain({initialData}:{initialData?:IListResponse<IBlogOverview>}) {
  const [search,setSearch]=useState('');
  const [tag,setTag]=useState('');
  const [sort,setSort]=useState<'descending'|'ascending'|'popular'>('descending');
  const query=useDeferredValue(search.trim());
  const {data,fetchNextPage,hasNextPage,isError,isPending,isFetchingNextPage,refetch}=useBlogOverviewList({page_size:24,sort,filter:tag,search:query},!tag&&!query&&sort==='descending'?initialData:undefined);
  const {data:tags}=useBlogTags();
  const items=data?.pages.flatMap(page=>page.results)??[];
  return <section className="px-4 py-6"><h1 className="text-title mb-2">블로그</h1>
    <p className="mb-6 opacity-80">실무 개발, 기술 학습과 성장 기록을 공유합니다.</p>
    <div className="flex flex-wrap gap-3 mb-8 items-end">
      <label className="flex flex-1 min-w-48 flex-col gap-1">제목 검색<input className="input input-bordered" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="검색어를 입력하세요" maxLength={100}/></label>
      <label className="flex flex-col gap-1">카테고리<select className="select select-bordered" value={tag} onChange={e=>setTag(e.target.value)}><option value="">전체</option>{tags?.map(t=><option key={t.name}>{t.name}</option>)}</select></label>
      <label className="flex flex-col gap-1">정렬<select className="select select-bordered" value={sort} onChange={e=>setSort(e.target.value as typeof sort)}><option value="descending">최신순</option><option value="ascending">오래된순</option><option value="popular">인기순 (조회수)</option></select></label>
    </div>
    {isPending && <p role="status">글을 불러오는 중입니다.</p>}
    {isError && <p role="alert">글을 불러오지 못했습니다. <button className="btn btn-sm" onClick={()=>void refetch()}>다시 시도</button></p>}
    {!isPending&&!isError&&!items.length&&<p role="status">검색 결과가 없습니다.</p>}
    <BlogList blogItems={items}/>
    {hasNextPage && <button className="btn btn-outline w-full mt-6" disabled={isFetchingNextPage} onClick={()=>void fetchNextPage()}>{isFetchingNextPage?'불러오는 중…':'더 보기'}</button>}
  </section>;
}
