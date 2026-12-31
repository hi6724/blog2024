import {isBankProject} from '@/lib/public-projects';
import { getDetail } from '@/lib/notion-detail';
import { NextRequest, NextResponse } from 'next/server';
export async function GET(_req: NextRequest, {params}: {params:Promise<{id:string}>}) {
  const {id}=await params;
  if (isBankProject(id)) return NextResponse.json({error:'Private details'},{status:404});
  if (!/^[0-9a-f-]{32,36}$/i.test(id)) return NextResponse.json({error:'Invalid ID'},{status:400});
  try { return NextResponse.json(await getDetail(id)); }
  catch { return NextResponse.json({error:'Page unavailable'},{status:404}); }
}
