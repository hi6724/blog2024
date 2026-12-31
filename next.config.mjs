/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { remotePatterns: [
    { protocol:'https', hostname:'firebasestorage.googleapis.com', pathname:'/v0/b/hunmok-fe31e.appspot.com/**' },
    { protocol:'https', hostname:'www.notion.so' },
    { protocol:'https', hostname:'images.unsplash.com' },
    { protocol:'https', hostname:'prod-files-secure.s3.us-west-2.amazonaws.com' },
    { protocol:'https', hostname:'secure.notion-static.com' },
    { protocol:'https', hostname:'**.notion.site' },
  ] },
};
export default nextConfig;
