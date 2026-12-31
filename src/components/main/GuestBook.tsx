'use client';
import { useGuestBookList } from '@/react-query/guestbook';
import Link from 'next/link';
import ChatItem from '../guestbook/ChatItem';
export default function GuestBook() {
  const {data,isError,isPending}=useGuestBookList({page_size:3,sort:'descending'});
  return <section className="my-12 px-4"><h2 className="text-title mb-6">방명록</h2>
    {isPending && <p role="status">방명록을 불러오는 중입니다.</p>}
    {isError && <p role="alert">방명록을 불러오지 못했습니다.</p>}
    <div className="grid gap-4 sm:grid-cols-3">{data?.pages[0]?.results.map(item=><ChatItem key={item.id} data={item}/>)}</div>
    <Link href="/guestbook" className="btn btn-outline mt-6">방명록 보기 · 작성하기</Link>
  </section>;
}
