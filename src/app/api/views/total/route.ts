import { NextResponse } from 'next/server';
import { readTotal } from '@/lib/notion-views';
export async function GET() { try { return NextResponse.json(await readTotal()); } catch { return NextResponse.json(null,{status:503}); } }
