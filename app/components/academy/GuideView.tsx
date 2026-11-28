import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  ROLE_ORDER,
  adjacentGuides,
  formatLength,
  getLocalGuide,
  getTopic,
  getUi,
  guidePath,
  libraryPath,
  localizeGuide,
  relatedGuides,
  textAttrs,
  type AcademyLocale,
  type AcademyNote,
} from '@/lib/academy'
import GuidePlayer from './GuidePlayer'
import GuideRow from './GuideRow'
import ViewedToggle from './ViewedToggle'
import s from './academy.module.css'

/** One guide: the video with its steps, the write-up, the details and the way onward. */
export default function GuideView({ locale, slug }: { locale: AcademyLocale; slug: string }) {
  const guide = getLocalGuide(slug, locale)
  if (!guide) notFound()

  const ui = getUi(locale)
  const t = ui.guide
  const home = libraryPath(locale)
  const topic = getTopic(guide.topic, locale)
  const neighbours = adjacentGuides(guide.slug)
  const previous = neighbours.previous && { ...neighbours.previous, guide: localizeGuide(neighbours.previous.guide, locale) }
  const next = neighbours.next && { ...neighbours.next, guide: localizeGuide(neighbours.next.guide, locale) }
  const related = relatedGuides(guide).map((item) => localizeGuide(item, locale))
  const roles = ROLE_ORDER.filter((role) => guide.roles.includes(role))
  // Set only where the words are English on a page in another language.
  const foreign = (lang: AcademyLocale) => textAttrs(lang, locale)
  const otherLang = (lang: AcademyLocale) => (lang === locale ? undefined : lang)

  const notes = (id: string, title: string, list: AcademyNote[] | undefined, lang: AcademyLocale) =>
    list &&
    list.length > 0 && (
      <section className={s.block} aria-labelledby={id}>
        <h2 id={id} className={s.blockTitle}>
          {title}
        </h2>
        <dl className={s.notes} {...foreign(lang)}>
          {list.map((note) => (
            <div key={note.title}>
              <dt>{note.title}</dt>
              <dd>{note.detail}</dd>
            </div>
          ))}
        </dl>
      </section>
    )

  return (
    <article className={s.wrap}>
      <nav className={s.crumbs} aria-label={t.breadcrumb}>
        <ol>
          <li>
            <Link href={home}>{t.home}</Link>
          </li>
          <li>
            <Link href={`${home}?topic=${topic.slug}`}>{topic.name}</Link>
          </li>
        </ol>
      </nav>

      <header className={s.guideHead}>
        <div>
          <h1 className={s.guideTitle} {...foreign(guide.lang)}>
            {guide.title}
          </h1>
          <p className={s.lead} {...foreign(guide.lang)}>
            {guide.summary}
          </p>
          <ul className={s.facts}>
            <li>
              <span className={s.num} aria-hidden="true" dir="ltr">
                {formatLength(guide.video.seconds)}
              </span>
              <span className={s.srOnly}>{ui.spokenLength(guide.video.seconds)}</span>
            </li>
            <li>{ui.stepCount(guide.steps.length)}</li>
            <li>{ui.levelLabel[guide.level]}</li>
            <li>{ui.forRoles(guide.roles)}</li>
          </ul>
        </div>
        <ViewedToggle slug={guide.slug} />
      </header>

      <GuidePlayer
        slug={guide.slug}
        title={guide.title}
        src={guide.video.src}
        poster={guide.video.poster}
        steps={guide.steps}
        lang={otherLang(guide.lang)}
        next={next ? { slug: next.guide.slug, title: next.guide.title, lang: otherLang(next.guide.lang) } : null}
      />

      <div className={s.blocks}>
        <section className={s.block} aria-labelledby="about">
          <h2 id="about" className={s.blockTitle}>
            {t.about}
          </h2>
          <div className={s.prose} {...foreign(guide.lang)}>
            {guide.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {notes('good-to-know', t.goodToKnow, guide.goodToKnow, guide.goodToKnowLang)}
        {notes('troubleshooting', t.troubleshooting, guide.troubleshooting, guide.troubleshootingLang)}

        <section className={s.block} aria-labelledby="details">
          <h2 id="details" className={s.blockTitle}>
            {t.details}
          </h2>
          <dl className={s.details}>
            <div>
              <dt>{t.topic}</dt>
              <dd>
                <Link href={`${home}?topic=${topic.slug}`}>{topic.name}</Link>
              </dd>
            </div>
            <div>
              <dt>{t.forWhom}</dt>
              <dd>
                {roles.map((role, index) => (
                  <span key={role}>
                    {index > 0 && ui.comma}
                    <Link href={`${home}?role=${role}`}>{ui.roleLabel[role]}</Link>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>{t.level}</dt>
              <dd>
                <Link href={`${home}?level=${guide.level}`}>{ui.levelLabel[guide.level]}</Link>
                {t.levelJoin}
                {ui.levelNote[guide.level]}
              </dd>
            </div>
            <div>
              <dt>{t.video}</dt>
              <dd>
                <span className={s.num} aria-hidden="true" dir="ltr">
                  {formatLength(guide.video.seconds)}
                </span>
                <span className={s.srOnly}>{ui.spokenLength(guide.video.seconds)}</span>
                {t.videoFacts}
              </dd>
            </div>
            <div>
              <dt>{t.lastChecked}</dt>
              <dd>
                <time dateTime={guide.updated}>{ui.formatDate(guide.updated)}</time>
                {t.checkedAgainst}
              </dd>
            </div>
            <div className={s.detailsTags}>
              <dt>{t.tags}</dt>
              <dd>
                <ul className={s.chips}>
                  {guide.tags.map((tag) => (
                    <li key={tag}>
                      <Link href={`${home}?tag=${tag}`} className={s.chip}>
                        {ui.tagLabel(tag)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </section>

        {related.length > 0 && (
          <section className={s.block} aria-labelledby="related">
            <h2 id="related" className={s.blockTitle}>
              {t.related}
            </h2>
            <ul className={s.rows}>
              {related.map((item) => (
                <GuideRow
                  key={item.slug}
                  guide={{
                    slug: item.slug,
                    title: item.title,
                    summary: item.summary,
                    roles: item.roles,
                    level: item.level,
                    seconds: item.video.seconds,
                    lang: otherLang(item.lang),
                  }}
                />
              ))}
            </ul>
          </section>
        )}
      </div>

      <nav className={s.pager} aria-label={t.more}>
        {previous && (
          <Link href={guidePath(previous.guide.slug, locale)} className={s.pagerLink}>
            <span className={s.pagerLabel}>
              <ArrowLeft className={s.mirror} aria-hidden="true" />
              {t.pager('previous', getTopic(previous.guide.topic, locale).name, previous.sameTopic)}
            </span>
            <span className={s.pagerTitle} {...foreign(previous.guide.lang)}>
              {previous.guide.title}
            </span>
          </Link>
        )}
        {next && (
          <Link href={guidePath(next.guide.slug, locale)} className={`${s.pagerLink} ${s.pagerNext}`}>
            <span className={s.pagerLabel}>
              {t.pager('next', getTopic(next.guide.topic, locale).name, next.sameTopic)}
              <ArrowRight className={s.mirror} aria-hidden="true" />
            </span>
            <span className={s.pagerTitle} {...foreign(next.guide.lang)}>
              {next.guide.title}
            </span>
          </Link>
        )}
      </nav>
    </article>
  )
}
