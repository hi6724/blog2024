import { REVALIDATE_TIME } from '@/constants';
import 'server-only';
import {isBankProject,BANK_PROJECT_TITLE,BANK_PROJECT_DESCRIPTION} from '@/lib/public-projects';

const database_id = '68009bd6df9640f9b09322eb70a3dee5';

export async function listProjects({cursor, page_size = 10, sort = 'descending'}: {cursor?: string | null; page_size?: number; sort?: string}) {
  validateList(page_size, sort);

  const projects = await (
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
            property: 'date',
            direction: sort === 'ascending' ? 'ascending' : 'descending',
          },
        ],
      }),
      next: { revalidate: REVALIDATE_TIME },
    })
  ).json();

  if (!Array.isArray(projects.results)) throw new Error('Project list unavailable');
  const returnObj = projects.results.map((result: any) => {
    const id = result.id;
    const iconType = result?.icon?.type;
    const icon = result.icon?.[iconType] ?? '💻';
    const startData = result?.properties?.date?.date?.start;
    const endDate = result?.properties?.date?.date?.end;
    const type = result?.properties?.type?.select?.name;
    const title = result?.properties?.name?.title?.[0]?.plain_text;
    const overview = result?.properties?.overview?.rich_text?.[0]?.plain_text;
    const coverType = result?.cover?.type;
    const thumbImageUri = result?.cover?.[coverType]?.url;
    const skills = result?.properties?.skills?.multi_select?.map((skill: any) => skill.name);
    const overview2 = result?.properties?.overview2?.rich_text?.[0]?.plain_text;
    const overviewImgType = result?.properties?.overviewImg?.files?.[0]?.type;
    const overviewImg = result?.properties?.overviewImg?.files?.[0]?.[overviewImgType]?.url;
    const link = result?.properties?.link?.url;

    if (isBankProject(id)) return {id,icon:'📱',thumbImageUri:'/thumbnail.png',startData,endDate,type,title:BANK_PROJECT_TITLE,skills:['Hybrid App','WebView','JavaScript'],overview:BANK_PROJECT_DESCRIPTION,overview2:'',overviewImg:'',link:undefined};
    return {
      id,
      icon,
      thumbImageUri,
      startData,
      endDate,
      type,
      title,
      skills,
      overview,
      overview2,
      overviewImg,
      link,
    };
  });

  // return NextResponse.json(tt);
  return {
    next_cursor: projects.next_cursor,
    has_more: projects.has_more,
    results: returnObj,
  };
}

function validateList(size: number, sort: string) { if (!Number.isInteger(size) || size < 1 || size > 100 || !['ascending','descending'].includes(sort)) throw new RangeError('Invalid list parameters'); }
