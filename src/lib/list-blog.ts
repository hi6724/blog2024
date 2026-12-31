import { getCommentCounts } from '@/lib/comment-counts';
import { REVALIDATE_TIME } from '@/constants';
import 'server-only';

const database_id = '8a3bdeb10ce94834a5ba6a8476f4d43c';

export async function listBlogs({filter, cursor, page_size = 10, sort = 'descending', search}: {filter?: string | null; cursor?: string | null; page_size?: number; sort?: string; search?: string | null}) {
  validateList(page_size, sort);
  const filterList = filter?.split(',').filter(Boolean).map((el) => ({
    property: 'types',
    multi_select: {
      contains: el.trim(),
    },
  }));
  const page = await (
    await fetch(`https://api.notion.com/v1/databases/${database_id}/query`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.NOTION_API_KEY}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28',
      },
      body: JSON.stringify({
        page_size,
        ...(!!cursor && { start_cursor: cursor }),
        sorts: [
          {
            property: sort === 'popular' ? 'views' : 'publishedAt',
            direction: sort === 'ascending' ? 'ascending' : 'descending',
          },
        ],
        ...((filterList?.length || search) && { filter: { and: [...(filterList?.length ? [{or: filterList}] : []), ...(search ? [{property: 'name', title: {contains: search.slice(0, 100)}}] : [])] } }),
      }),
      next: { revalidate: REVALIDATE_TIME },
    })
  ).json();

  if (!Array.isArray(page.results)) throw new Error('Blog list unavailable');
  const returnObj = page.results.map((result: any) => {
    const id = result.id;
    const createdAt = result.properties?.publishedAt?.date?.start;
    const iconType = result.icon?.type;
    const icon = result.icon?.[iconType] ?? '🥳';
    const tags = result.properties?.types?.['multi_select'] ?? [];
    const title = result.properties?.name?.title?.[0]?.plain_text;
    const coverType = result.cover?.type;
    const thumbImageUri = result.cover?.[coverType]?.url;
    const overview = result.properties?.overview?.['rich_text']?.[0]?.['plain_text'];
    const comments = result.properties?.comments?.['number'];
    return { id, createdAt, icon, tags, title, thumbImageUri, overview, comments };
  });

  // Keep public comment badges in sync with Supabase, independently of Notion's cache.
  const counts = await getCommentCounts((returnObj ?? []).map((row: { id: string }) => row.id)).catch(() => null);
  return {
    next_cursor: page.next_cursor,
    has_more: page.has_more,
    results: returnObj?.map((row: { id: string }) => ({ ...row, comments: counts ? counts[row.id] ?? 0 : undefined })),
  };
}

function validateList(size: number, sort: string) { if (!Number.isInteger(size) || size < 1 || size > 100 || !['ascending','descending','popular'].includes(sort)) throw new RangeError('Invalid list parameters'); }
