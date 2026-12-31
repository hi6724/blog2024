'use client';
import Link from 'next/link';
import { useProjectOverviewList } from '@/react-query/project';
import type { IListResponse, IProjectOverView } from '@/react-query/types';
export default function MainProject({initialData}:{initialData?:IListResponse<IProjectOverView>}) {
  const {data,isError,isPending}=useProjectOverviewList({page_size:3,sort:'descending'},initialData);
  return <section className="px-4 my-12" aria-labelledby="projects-title">
    <h2 id="projects-title" className="text-title mb-6">대표 프로젝트</h2>
    {isPending && <p role="status">프로젝트를 불러오는 중입니다.</p>}
    {isError && <p role="alert">프로젝트를 불러오지 못했습니다.</p>}
    <div className="grid gap-4 md:grid-cols-3">
      {data?.pages[0]?.results.map(project=><Link key={project.id} href={`/project/${project.id}`} className="card border border-base-300 bg-base-200 hover:border-primary focus-visible:outline focus-visible:outline-primary">
        <div className="card-body gap-3 p-5"><span className="badge">{project.type}</span><h3 className="card-title">{project.title}</h3>
        <p className="text-sm opacity-80 line-clamp-5">{project.overview}</p>
        <div className="flex flex-wrap gap-1">{project.skills?.slice(0,6).map(skill=><span className="badge badge-outline text-xs" key={skill}>{skill}</span>)}</div><span className="text-primary text-sm">프로젝트 자세히 보기 →</span></div>
      </Link>)}
    </div><Link href="/project" className="btn btn-outline mt-6">모든 프로젝트 보기</Link>
  </section>;
}
