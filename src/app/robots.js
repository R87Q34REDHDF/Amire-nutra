import {base} from '@/data/site';
export const dynamic='force-static';
export default function robots(){
  return {rules:{userAgent:'*',allow:'/',disallow:['/admin/','/portal/','/api/']},sitemap:base+'/sitemap.xml'};
}
