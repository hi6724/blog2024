import { CONTENT_STALE_MS } from '@/lib/cache-policy';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { IListQueryParams, IListResponse, IProjectOverView } from './types';
import { formatSearchParams } from '@/lib/params';

export const getProjectList = async (params: IListQueryParams) => {
  const response=await fetch(`/api/project?${formatSearchParams(params)}`);
  if(!response.ok) throw new Error('목록을 불러오지 못했습니다.');
  return response.json();
};

export const useProjectOverviewList = (params: IListQueryParams, initialData?: IListResponse<IProjectOverView>) =>
  useInfiniteQuery<IListResponse<IProjectOverView>>({
    staleTime: CONTENT_STALE_MS,
    queryKey: ['project-ovreview-list', ...Object.values(params)],
    // @ts-ignore
    queryFn: ({ pageParam }) => getProjectList({ ...params, ...(!!pageParam && { cursor: pageParam }) }),
    initialPageParam: null,
    initialData: initialData ? {pages:[initialData],pageParams:[null]} : undefined,
    getNextPageParam: (lastPage, pages) => lastPage.next_cursor,
  });

export const getProjectDetail = async (id: string) => {
  const data = await (await fetch(`/api/project/${id}`)).json();
  return data;
};

export const useProjectDetail = (id: string) =>
  useQuery({
    staleTime: CONTENT_STALE_MS,
    queryKey: ['project-detail', id],
    queryFn: () => getProjectDetail(id),
  });
