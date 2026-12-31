'use client';
import { useTheme } from 'next-themes';
import BlogDetailContent from './BlogDetailContent';
export default function BlogDetailMain({data,id}:{data:any;id:string}){
  const {resolvedTheme}=useTheme();
  return <div className='relative'><BlogDetailContent data={data} id={id} darkMode={resolvedTheme==='dark'}/></div>;
}
