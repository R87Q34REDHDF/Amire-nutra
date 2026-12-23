import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { articles, articlePath, journalMetadata } from '../articles'

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

function findArticle(slug) {
  const article = articles.find(item => item.slug === slug)
  if (!article) notFound()
  return article
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  return journalMetadata(findArticle(slug))
}

export default async function JournalArticle({ params }) {
  const { slug } = await params
  const article = findArticle(slug)
  const related = articles.filter(item => item.slug !== slug)

  return (
    <>
      <article>
        <header className="an-soft">
          <div className="an-wrap py-8 sm:py-12">
            <Link href="/blog/" className="an-link mb-8"><ArrowLeft size={17} aria-hidden="true" /> All guides</Link>
            <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
              <div>
                <p className="an-kicker">{article.category}</p>
                <h1 className="an-title mt-4 text-balance">{article.title}</h1>
                <p className="an-lead mt-5">{article.description}</p>
              </div>
              <div className="relative aspect-[3/2] overflow-hidden rounded-[20px] lg:aspect-[4/3]">
                <Image src={article.image} alt={article.alt} fill loading="eager" sizes="(min-width: 1024px) 43vw, 90vw" className="object-cover" />
              </div>
            </div>
          </div>
        </header>

        <div className="an-wrap an-section">
          <div className="mx-auto max-w-[720px]">
            {article.sections.map(section => (
              <section key={section.title} className="mb-10">
                <h2 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{section.title}</h2>
                <p className="mt-4 text-[17px] leading-8 text-[var(--muted)] sm:text-lg">{section.text}</p>
              </section>
            ))}
            <section className="an-soft rounded-[18px] p-6 sm:p-9">
              <h2 className="an-kicker">Example enquiry</h2>
              <blockquote className="mt-4 text-lg leading-8 text-[var(--ink)]">{article.example}</blockquote>
            </section>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link href={`/contact/?topic=${encodeURIComponent(article.topic)}`} className="an-btn">
                {article.action} <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href={article.service.href} className="an-link">{article.service.label} <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </article>

      <section className="an-soft an-section" aria-labelledby="related-guides">
        <div className="an-wrap">
          <h2 id="related-guides" className="an-h2 mb-7">Related guides</h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {related.map(item => (
              <Link key={item.slug} href={articlePath(item)} className="an-card flex items-center gap-4 p-4 sm:gap-6 sm:p-6">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl sm:size-28">
                  <Image src={item.image} alt="" fill sizes="112px" className="object-cover" />
                </div>
                <h3 className="text-lg leading-snug font-bold tracking-tight sm:text-2xl">{item.title}</h3>
                <ArrowRight size={20} className="ml-auto hidden shrink-0 text-[var(--plum)] sm:block" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
