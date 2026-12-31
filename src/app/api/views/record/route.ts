import { NextRequest, NextResponse } from 'next/server';
import { recordView } from '@/lib/notion-views';
export async function POST(req: NextRequest) {
  try {
    const {kind,id} = await req.json();
    if (!['home','blog','project'].includes(kind)) return NextResponse.json({ok:false},{status:400});
    await recordView(kind,id);
    return NextResponse.json({ok:true});
  } catch { return NextResponse.json({ok:false},{status:503}); }
}
