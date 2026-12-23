import {base} from '@/data/site';
import {categories,services,formats,company} from '@/data/navigation';
import {articles} from './blog/articles';
export const dynamic='force-static';
export default function sitemap(){
  const paths = [
    '/', '/products/', '/services/', '/range-of-products/', '/contact/', '/customize/', '/blog/', '/privacy/', '/terms/',
    ...[...categories,...services,...formats,...company].map(([,href])=>href),
    ...articles.map(({slug})=>'/blog/'+slug+'/')
  ];
  return paths.map(path=>({url:base+path}));
}
