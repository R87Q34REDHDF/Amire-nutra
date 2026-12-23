import Link from 'next/link';
export default function NotFound(){
 return <section className="an-section an-wrap">
   <p className="an-kicker">Error 404</p>
   <h1 className="an-title mt-4">We couldn’t find that page.</h1>
   <p className="an-lead mt-6">Check the address or browse the product catalogue to find a formulation.</p>
   <div className="flex gap-3 flex-wrap mt-8"><Link href="/" className="an-btn">Back to home</Link><Link href="/products/" className="an-btn an-outline">Browse products</Link><Link href="/contact/" className="an-link">Contact us</Link></div>
 </section>;
}
