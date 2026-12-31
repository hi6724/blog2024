import { NextResponse } from 'next/server';
import { readProjectTotal } from '@/lib/notion-views';
export async function GET() { try { return NextResponse.json(await readProjectTotal()); } catch { return NextResponse.json(null,{status:503}); } }
