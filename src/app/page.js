import Link from 'next/link';
import Image from 'next/image';
import {ArrowRight,ArrowUpRight,FileCheck2} from 'lucide-react';
import Hero from '@/components/common/home/Hero';
import ContactSection from '@/components/common/home/ContactSection';
import FormatVisual from '@/components/products/FormatVisual';
import {services} from '@/components/premium/services';
import {categories} from '@/data/navigation';
import {productForms} from '@/data/productForms';
import {Questions} from './about/Company';
import {articles,articlePath} from './blog/articles';
import s from '@/components/common/home/Home.module.css';

export const metadata={alternates:{canonical:'/'}};
const faqs=[
 ['How many units do I need for a first order?', 'Minimum quantities depend on the formula, format and packaging. Send the number of packs you need for each flavour or size so the team can check the minimum run.'],
 ['Can I use my own formula?', 'Yes. Start with your preferred ingredients, flavour and pack size. If the ratios are confidential, ask about a non-disclosure agreement before sharing them.'],
 ['What should I review in a sample?', 'Compare the taste, texture, colour and serving size against your brief. Record any changes and approve the final specification before the production run.'],
 ['What information do you need for pricing?', 'Share the product format, pack size, quantity, destination and target launch date. Include any preferences for testing or labelling.']
];
export default function Home(){
 return <>
  <Hero/>
  <section aria-label="Quality documents" className={s.proof}><div className="an-wrap">
   <Link href="/certifications/"><FileCheck2 size={24}/>Quality documents</Link>
   {['ISO 9001','ISO 22000','HACCP','WHO-GMP'].map(label=><span key={label}>{label}</span>)}
   <Link href="/certifications/#documents">View records <ArrowUpRight size={18}/></Link>
  </div></section>
  <section className="an-section an-wrap grid items-center gap-9 lg:grid-cols-[1.04fr_.96fr] lg:gap-20">
   <div className="relative aspect-[8/5] overflow-hidden rounded-3xl">
    <Image src="/blog-post1.jpeg" alt="An operator adjusting stainless steel processing equipment" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover"/>
   </div>
   <div>
    <p className="an-kicker">About Admire Nutra</p>
    <h2 className="an-h2 mt-4">A manufacturing partner from brief to batch.</h2>
    <p className="an-lead mt-5">Develop a custom formulation or start with a private-label concept. Our team helps you work through samples, production and packaging for your launch.</p>
    <Link href="/about/" className="an-link mt-5">Meet Admire Nutra <ArrowRight size={18} aria-hidden="true"/></Link>
   </div>
  </section>
  <section className="an-section an-wrap">
   <div className={s.sectionTitle}><div><p className="an-kicker">Dosage formats</p><h2 className="an-h2 mt-4">Choose how you’ll deliver it</h2></div><Link href="/range-of-products/" className="an-link">Compare formats <ArrowRight size={17}/></Link></div>
   <div className={s.formats}>{productForms.map(({id,name})=><Link key={id} href={'/range-of-products/'+id+'/'}><div className="aspect-[3/2] overflow-hidden rounded-2xl"><FormatVisual id={id}/></div><span>{name}<ArrowUpRight size={18}/></span></Link>)}</div>
  </section>
  <section className="an-section an-soft">
   <div className="an-wrap grid lg:grid-cols-[.93fr_1.07fr] gap-9 lg:gap-20">
    <div>
      <p className="an-kicker">Manufacturing services</p>
      <h2 className="an-h2 mt-4">Bring a brief, a sample or a finished formula.</h2>
      <p className="an-lead mt-5">Choose the stages you need us to handle, from early formulation trials to a full production run.</p>
      <Link href="/process/" className="an-link mt-4">Follow the production process <ArrowRight size={17}/></Link>
      <Image className="mt-7 rounded-2xl object-cover w-full aspect-[16/9]" sizes="(min-width:1024px) 42vw,90vw" src="/Reverse Engineering.jpeg" alt="A technician in a blue gown inspecting production equipment" width={758} height={500}/>
    </div>
    <div className={s.serviceList}>{services.map(({title,short,id})=><Link key={id} href={'/services/'+id+'/'}><div><h3>{title}</h3><p>{short}</p></div><ArrowUpRight size={20} aria-hidden="true"/></Link>)}</div>
   </div>
  </section>
  <section className="an-section an-wrap">
   <div className={s.sectionTitle}>
    <div><p className="an-kicker">Journal</p><h2 className="an-h2 mt-4">Plan your supplement launch</h2></div>
    <Link href="/blog/" className="an-link">View all guides <ArrowRight size={18} aria-hidden="true"/></Link>
   </div>
   <div className="grid gap-7 md:grid-cols-3">
    {articles.map(article=><Link href={articlePath(article)} key={article.slug} className="an-card group grid grid-rows-[auto_1fr] overflow-hidden">
     <figure className="relative aspect-[16/10] overflow-hidden">
      <Image src={article.image} alt={article.alt} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover"/>
     </figure>
     <div className="flex flex-col p-5 sm:p-6">
      <p className="an-kicker">{article.category}</p>
      <h3 className="mt-3 text-xl">{article.title}</h3>
      <p className="mt-3 mb-4 text-[var(--muted)]">{article.description}</p>
      <span className="an-link mt-auto">Read the guide <ArrowRight size={16} aria-hidden="true"/></span>
     </div>
    </Link>)}
   </div>
  </section>
  <section className={'an-section '+s.catalog}>
   <div className="an-wrap grid lg:grid-cols-[.9fr_1.1fr] items-start gap-9 lg:gap-18">
    <div><p className="an-kicker text-white">Product catalogue</p><h2 className="an-h2 mt-4">What are you developing?</h2>
     <p className="mt-5 text-white/80 max-w-md">Explore formula ideas by category, then send your shortlist to our team for a quote.</p>
     <Link className="an-btn an-outline mt-7" href="/products/">Search the catalogue <ArrowRight size={17}/></Link>
    </div>
    <div className="grid sm:grid-cols-2 sm:gap-x-9">{categories.map(([name,url])=><Link key={name} href={url}>{name}<ArrowUpRight size={17}/></Link>)}</div>
   </div>
  </section>
  <Questions entries={faqs} title="Planning your first batch" topic="New product enquiry"/>
  <ContactSection/>
 </>;
}
