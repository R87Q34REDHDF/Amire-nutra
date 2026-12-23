import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { articles, articlePath, journalMetadata } from './articles'

const [featured, ...more] = articles

export const metadata = journalMetadata({
  title: 'Supplement Manufacturing Guides & Ingredient Trends',
  description: 'Practical guides to whey ingredients, hybrid protein blends and minimum order quantities for brands planning a supplement launch.',
  image: featured.image,
  alt: featured.alt,
})

export default function JournalPage() {
  return (
    <div className="an-wrap an-section">
      <header className="mb-10 max-w-3xl">
        <p className="an-kicker">The Admire Nutra journal</p>
        <h1 className="an-title mt-4">Guides for supplement brands</h1>
        <p className="an-lead mt-5">Plan your formula, compare samples and work out how much to order for your first launch.</p>
      </header>

      <article className="an-soft rounded-[22px]">
        <Link href={articlePath(featured)} className="group grid items-center overflow-hidden rounded-[22px] lg:grid-cols-[1.15fr_1fr]">
          <div className="relative aspect-[3/2] overflow-hidden lg:h-full lg:min-h-[390px] lg:aspect-auto">
            <Image src={featured.image} alt={featured.alt} fill loading="eager" sizes="(min-width: 1024px) 50vw, 90vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]" />
          </div>
          <div className="p-6 sm:p-9 xl:p-14">
            <p className="an-kicker">{featured.category}</p>
            <h2 className="an-h2 mt-4 text-balance">{featured.title}</h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">{featured.description}</p>
            <span className="an-link mt-7">Read the guide <ArrowRight size={18} aria-hidden="true" /></span>
          </div>
        </Link>
      </article>

      <section aria-labelledby="more-guides" className="mt-14 sm:mt-20">
        <h2 id="more-guides" className="an-h2 mb-7">More guides</h2>
        <div className="grid gap-10 md:grid-cols-2 md:gap-8">
          {more.map(article => (
            <article key={article.slug}>
              <Link href={articlePath(article)} className="group flex h-full flex-col items-start">
                <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-[18px]">
                  <Image src={article.image} alt={article.alt} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]" />
                </div>
                <p className="an-kicker">{article.category}</p>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl">{article.title}</h3>
                <p className="mt-3 mb-5 max-w-xl leading-7 text-[var(--muted)]">{article.description}</p>
                <span className="an-link mt-auto">Read the guide <ArrowRight size={18} aria-hidden="true" /></span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
