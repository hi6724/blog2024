// The source Notion page remains unchanged. Internal work screens and vendor/product
// details are not distributed publicly until publication permission is confirmed.
export const BANK_PROJECT_ID='26121d41-62d4-8029-91d4-f3d04f419ed1';
export const BANK_PROJECT_TITLE='KB 태블릿브랜치';
export const BANK_PROJECT_DESCRIPTION='은행원의 외근 업무를 지원하는 태블릿 기반 하이브리드 앱입니다. 웹 화면과 네이티브 기능의 연동, 사용성 개선, 오류 대응 및 안정적인 운영에 참여했습니다.';
export const isBankProject=(id:string)=>id.replace(/-/g,'').toLowerCase()===BANK_PROJECT_ID.replace(/-/g,'');
