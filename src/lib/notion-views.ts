import 'server-only';
const ids = { total:'15521d41-62d4-80a8-bcf9-cbd0da33af03', blog:'16121d41-62d4-80c4-954f-f4e07e61b9f4', project:'16121d41-62d4-80c1-b693-e9a2079ca3ca', posts:'16121d41-62d4-8073-87d5-f518074a0150' };
const auth = () => ({Authorization: `Bearer ${process.env.NOTION_API_KEY}`, 'Notion-Version':'2022-06-28','Content-Type':'application/json'});
export async function readNumber(id: string, prop = 'dKMK', refresh = false) {
  const res = await fetch(`https://api.notion.com/v1/pages/${id}/properties/${prop}`, {headers:auth(), ...(refresh ? {cache:'no-store' as const} : {next:{revalidate:300}})});
  if (!res.ok) throw new Error('Statistics unavailable');
  const data = await res.json();
  if (typeof data.number !== 'number') throw new Error('Invalid statistics');
  return data.number as number;
}
export const readTotal = () => readNumber(ids.total);
export const readPosts = () => readNumber(ids.posts);
async function increment(id: string, property='dKMK') {
  const count = await readNumber(id,property,true);
  const response = await fetch(`https://api.notion.com/v1/pages/${id}`, {method:'PATCH', headers:auth(), body:JSON.stringify({properties:{views:{number:count+1}}})});
  if (!response.ok) throw new Error('View update unavailable');
}
export async function recordView(kind: 'home'|'blog'|'project', id?: string) {
  if (kind === 'home') return increment(ids.total);
  if (!id || !/^[0-9a-f-]{32,36}$/i.test(id)) throw new Error('Invalid page');
  // Verify membership in the public database before writing a Notion page.
  const response = await fetch(`https://api.notion.com/v1/pages/${id}`, {headers:auth(),cache:'no-store'});
  if (!response.ok) throw new Error('Page unavailable');
  const page = await response.json();
  const wanted=kind==='blog'?'8a3bdeb10ce94834a5ba6a8476f4d43c':'68009bd6df9640f9b09322eb70a3dee5';
  if (page.parent?.database_id?.replace(/-/g,'') !== wanted || typeof page.properties?.views?.number !== 'number') throw new Error('Invalid public page');
  const updated = await fetch(`https://api.notion.com/v1/pages/${id}`, {method:'PATCH',headers:auth(),body:JSON.stringify({properties:{views:{number:page.properties.views.number+1}}})});
  if (!updated.ok) throw new Error('View update unavailable');
  await Promise.all([increment(ids.total),increment(ids[kind])]);
}
export const readBlogTotal = () => readNumber(ids.blog);
export const readProjectTotal = () => readNumber(ids.project);
