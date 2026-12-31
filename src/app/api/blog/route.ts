import { listBlogs } from '@/lib/list-blog';
import { NextRequest, NextResponse } from 'next/server';
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  try { return NextResponse.json(await listBlogs({cursor: q.get('cursor'), page_size: Number(q.get('page_size') ?? 10), sort: q.get('sort') ?? 'descending', filter: q.get('filter'), search: q.get('search')})); }
  catch (error) { return NextResponse.json({error: '목록을 불러오지 못했습니다.'}, {status: error instanceof RangeError ? 400 : 502}); }
}
