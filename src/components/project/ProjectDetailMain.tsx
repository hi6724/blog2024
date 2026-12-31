'use client';
import CommentSection from '@/components/comments/CommentSection';
import { useMobile } from '@/hooks/useMobile';
import Image from 'next/image';
import { NotionRenderer } from 'react-notion-x';
import { Collection } from 'react-notion-x/build/third-party/collection';
import MyCodeBlock from '../notion/MyCodeBlock';
import MyDateProperty from '../notion/MyDateProperty';
import { useMemo } from 'react';
import { useTheme } from 'next-themes';

const NAME_MAP: { [key: string]: string } = {
  date: '진행기간',
  type: '프로젝트 유형',
  link: '링크',
  skills: '기술 스택',
  overview: '프로젝트 개요',
  views: '조회수',
};
const DELETE_KEYS = ['overviewImg', 'createdAt', 'id', 'ID', '관리 ID', '고유 ID', 'overview2', '상태'];

function ProjectDetailMain({ data, id }: { data: any; id: string }) {
  const {resolvedTheme}=useTheme();
  return <ProjectDetailContent data={data} id={id} darkMode={resolvedTheme==='dark'}/>;
}

export default ProjectDetailMain;

function ProjectDetailContent({ data, darkMode, id }: { data: any; darkMode: boolean; id: string }) {
  const isMobile = useMobile();
  data=useMemo(()=>structuredClone(data),[data]);
  const deleteKeys=[...DELETE_KEYS];
  const collectionKey = Object.keys(data?.collection ?? {})?.[0];
  const schema = data?.collection?.[collectionKey]?.value?.schema;
  let title = '';

  // 링크가 없는 페이지는 링크 항목을 삭제
  Object.keys(data?.block ?? {}).forEach((key) => {
    const type = data.block[key]?.value?.type;
    if (type !== 'page') return;
    title = data.block[key].value.properties?.title?.[0]?.[0] ?? '';


    if (!data.block[key].value.properties.BUjZ?.[0]?.[0]) deleteKeys.push('link');
    if (!data.block[key].value.properties['M\\ky']?.[0]?.[0]) deleteKeys.push('views');
  });

  // 페이지 프로퍼티 이름 변경
  Object.keys(schema ?? {}).forEach((key) => {
    const name = schema[key].name;
    if (deleteKeys.includes(name)) {
      delete schema[key];
    } else if (name in NAME_MAP) {
      schema[key].name = NAME_MAP[name];
    }
  });

  return (
    <NotionRenderer
      recordMap={data}
      showTableOfContents
      pageAside={
        <button type='button' className="notion-table-of-contents-item !text-xl" onClick={() => window.scrollTo(0, 0)}>
          {title}
        </button>
      }
      darkMode={darkMode}
      components={{
        Image: Image,
        Collection,
        propertyDateValue: MyDateProperty,
        Code: MyCodeBlock,
      }}
      footer={<CommentSection pageId={id} />}
      fullPage
      className={`!font-sans w-full`}
    />
  );
}
