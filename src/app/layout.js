import './globals.css';
import { Providers } from '@/components/Providers';
import Navbar from '@/components/common/layout/Navbar';
import Footer from '@/components/common/layout/Footer';
import JsonLd from '@/components/JsonLd';
import { base, location, sales } from '@/data/site';

const title = 'Supplement manufacturing & private labelling';
const description = 'Develop your own supplement range with Admire Nutra in Noida. Explore formulation, manufacturing, testing and packaging for six product formats.';
export const metadata = {
  metadataBase: new URL(base), title: { default: title+' | Admire Nutra', template: '%s | Admire Nutra' },
  description,
  openGraph:{siteName:'Admire Nutra',type:'website',locale:'en_IN',url:'/',title,description,images:[{url:'/blog-post1.jpeg',alt:'Nutraceutical production equipment'}]},
};
const org = {
  '@context':'https://schema.org', '@type':['Organization','LocalBusiness'], name:'Admire Nutra', url:base,
  logo:base+'/admire-nutra-logo.png',email:sales.email,telephone:sales.phone,
  address:{'@type':'PostalAddress',streetAddress:location.streetAddress,addressLocality:location.city,addressRegion:location.state,postalCode:location.postalCode,addressCountry:location.country},
  geo:{'@type':'GeoCoordinates',latitude:location.latitude,longitude:location.longitude}
};
export default function RootLayout({children}) {
  return <html lang="en"><head><link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head>
    <body><JsonLd data={org}/><Providers>
      <a className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:bg-white focus:p-4 focus:z-[300]" href="#main">Skip to content</a>
      <Navbar/><main id="main" tabIndex={-1} className="min-h-[50vh] focus:outline-none">{children}</main><Footer/>
    </Providers></body></html>;
}
