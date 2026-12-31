import { completedMonths, fallbackEmployment, formatMonths } from '@/lib/career';
import { readAboutMe } from '@/lib/about-me';
import { NextResponse } from 'next/server';
export const revalidate=300;
export async function GET(){
  const rows=await readAboutMe().catch(()=>null);
  const jobs=rows?.filter((row:any)=>row.date?.start && row.tags?.some((tag:any)=>tag.name==='job')).map((row:any)=>({title:row.title,start:row.date.start,end:row.date.end}))??fallbackEmployment;
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const months=jobs.map((job:any)=>completedMonths(job.start,job.end??today));
  return NextResponse.json({total:formatMonths(months.reduce((a:number,b:number)=>a+b,0)),kb:formatMonths(months[0]??0),tmax:formatMonths(months[1]??0)});
}
