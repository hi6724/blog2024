'use client';
import { useEffect } from 'react';
export default function ViewTracker({kind='home', id}: {kind?:'home'|'blog'|'project';id?:string}) {
  useEffect(() => {
    const key = 'view:' + kind + ':' + (id ?? '');
    try {
      const previous = Number(sessionStorage.getItem(key) ?? 0);
      if (Date.now()-previous < 30 * 60 * 1000) return;
      sessionStorage.setItem(key,String(Date.now()));
    } catch {}
    void fetch('/api/views/record',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,id}),keepalive:true}).catch(()=>{});
  },[kind,id]);
  return null;
}
