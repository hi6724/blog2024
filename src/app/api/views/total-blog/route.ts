import { NextResponse } from 'next/server';
import { readBlogTotal } from '@/lib/notion-views';
export async function GET() { try { return NextResponse.json(await readBlogTotal()); } catch { return NextResponse.json(null,{status:503}); } }
