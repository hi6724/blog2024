'use client';
import ProjectList from '@/components/project/ProjectList';
import { useProjectOverviewList } from '@/react-query/project';
import type { IProjectOverView, IListResponse } from '@/react-query/types';
export default function ProjectMain({initialData}:{initialData?:IListResponse<IProjectOverView>}) {
  const {data,fetchNextPage,hasNextPage,isPending,isError,refetch,isFetchingNextPage}=useProjectOverviewList({page_size:6,sort:'descending'},initialData);
  const projects=data?.pages.flatMap(page=>page.results) ?? [];
  return <section className="px-4 py-6"><h1 className="text-title mb-6">프로젝트</h1>
    {isPending && <p role="status">프로젝트를 불러오는 중입니다.</p>}
    {isError && <p role="alert">목록을 불러오지 못했습니다. <button className="btn btn-sm" onClick={()=>void refetch()}>다시 시도</button></p>}
    <ProjectList projects={projects}/>
    {hasNextPage && <button className="btn btn-outline w-full" disabled={isFetchingNextPage} onClick={()=>void fetchNextPage()}>{isFetchingNextPage?'불러오는 중…':'더 보기'}</button>}
  </section>;
}
