import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
import HeroVideo from './HeroVideo';
import ClientCount from './ClientCount';
import s from './Home.module.css';

export default function Hero(){
 return <section className={s.hero}>
   <HeroVideo/>
   <div className={'an-wrap '+s.heroInner}>
    <div className={s.copy}>
    <p className="an-kicker">Premium Nutraceutical Manufacturing</p>
    <h1>Your Vision. <span>Our Manufacturing Expertise.</span></h1>
    <p className="an-lead">From formulation to finished products, we help brands develop high-quality nutraceutical solutions with precision, innovation and care.</p>
    <div className={s.ctas}>
      <Link href="/contact/" className={'an-btn '+s.heroQuote}>Get a Free Quote <ArrowRight size={18}/></Link>
      <Link href="/products/" className="an-btn an-outline">Explore Our Products</Link>
    </div>
    <ClientCount/>
    </div>
   </div>
 </section>;
}
