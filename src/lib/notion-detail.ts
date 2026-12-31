import 'server-only';
import { myNotionClient } from '@/lib/notion';
import { unstable_cache } from 'next/cache';
import { cache } from 'react';
import {isBankProject} from '@/lib/public-projects';
const publicDatabases = ['8a3bdeb10ce94834a5ba6a8476f4d43c','68009bd6df9640f9b09322eb70a3dee5'];
export const getDetail = cache(unstable_cache(async (id:string) => {
  if (isBankProject(id) || !/^[0-9a-f-]{32,36}$/i.test(id)) throw new Error('Invalid page');
  const response=await fetch(`https://api.notion.com/v1/pages/${id}`,{headers:{Authorization:`Bearer ${process.env.NOTION_API_KEY}`,'Notion-Version':'2022-06-28'},next:{revalidate:1800}});
  if(!response.ok) throw new Error('Page unavailable');
  const page=await response.json();
  if(page.archived || page.in_trash || !publicDatabases.includes(page.parent?.database_id?.replace(/-/g,'') ?? '')) throw new Error('Page unavailable');
  return myNotionClient.getPage(id);
}, ['notion-page-v3'], {revalidate:1800}));
