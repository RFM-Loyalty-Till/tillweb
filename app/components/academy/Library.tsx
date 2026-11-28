'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { LEVEL_ORDER, ROLE_ORDER } from '@/lib/academy/format'
import { libraryPath } from '@/lib/academy/i18n'
import {
  EMPTY_FILTERS,
  countOptions,
  filtersToQuery,
  findGuides,
  hasFilters,
  parseFilters,
  sameFilters,
  type LibraryEntry,
  type LibraryFilters,
  type ViewedFilter,
} from '@/lib/academy/search'
import type { AcademyLevel, AcademyRole, AcademyTopic, AcademyTopicInfo } from '@/lib/academy/types'
import GuideRow from './GuideRow'
import { useUi } from './locale'
import { useViewed } from './viewedStore'
import s from './academy.module.css'

const VIEWED_VALUES: ViewedFilter[] = ['todo', 'done']

type CopyState = 'idle' | 'copied' | 'failed'

export default function Library({
  entries,
  topics,
  tags,
  initialFilters,
}: {
  entries: LibraryEntry[]
  topics: AcademyTopicInfo[]
  /** Tags offered as chips: the ones shared by several guides. */
  tags: string[]
  initialFilters: LibraryFilters
}) {
  const ui = useUi()
  const t = ui.library
  const viewedOptions = VIEWED_VALUES.map((value) => ({ value, label: value === 'todo' ? t.notViewed : t.viewed }))
  const [filters, setFilters] = useState<LibraryFilters>(initialFilters)
  const [copy, setCopy] = useState<CopyState>('idle')
  // Phones keep the four pickers behind one button so the list starts on the first screen.
  const [pickersOpen, setPickersOpen] = useState(
    () => Boolean(initialFilters.topic || initialFilters.role || initialFilters.level || initialFilters.show)
  )
  const pickerCount = [filters.topic, filters.role, filters.level, filters.show].filter(Boolean).length
  const searchRef = useRef<HTMLInputElement>(null)
  const { ready, viewed: viewedSet } = useViewed()
  const viewed = ready ? viewedSet : null

  // The address bar is the shareable copy of the filters. Follow it when the visitor moves
  // through history, and write to it (without adding history entries) when a filter changes.
  useEffect(() => {
    const fromUrl = () => {
      const next = parseFilters(new URLSearchParams(window.location.search))
      setFilters((current) => (sameFilters(current, next) ? current : next))
    }
    fromUrl()
    window.addEventListener('popstate', fromUrl)
    return () => window.removeEventListener('popstate', fromUrl)
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const url = `${window.location.pathname}${filtersToQuery(filters)}`
      if (url === `${window.location.pathname}${window.location.search}`) return
      try {
        window.history.replaceState(null, '', url)
      } catch {
        // Some browsers limit how often the address can change. The filters still work.
      }
    }, 250)
    return () => window.clearTimeout(timer)
  }, [filters])

  const set = (patch: Partial<LibraryFilters>) => {
    setCopy('idle')
    setFilters((current) => ({ ...current, ...patch }))
  }
  const toggle = <K extends 'topic' | 'role' | 'level' | 'tag' | 'show'>(key: K, value: LibraryFilters[K]) =>
    set({ [key]: filters[key] === value ? null : value } as Partial<LibraryFilters>)

  const hits = useMemo(() => findGuides(entries, filters, viewed), [entries, filters, viewed])
  const counts = useMemo(
    () => ({
      topic: countOptions(entries, filters, viewed, 'topic'),
      role: countOptions(entries, filters, viewed, 'role'),
      level: countOptions(entries, filters, viewed, 'level'),
      tag: countOptions(entries, filters, viewed, 'tag'),
      show: countOptions(entries, filters, viewed, 'show'),
    }),
    [entries, filters, viewed],
  )

  const query = filters.q.trim()
  const filtered = hasFilters(filters)
  const tagChips = filters.tag && !tags.includes(filters.tag) ? [filters.tag, ...tags] : tags
  const topicName = (slug: AcademyTopic) => topics.find((topic) => topic.slug === slug)?.name ?? slug

  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}${filtersToQuery(filters)}`
    try {
      await navigator.clipboard.writeText(url)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  const clearAll = () => {
    set(EMPTY_FILTERS)
    searchRef.current?.focus()
  }

  const countOf = (map: Map<string, number>, key: string) => map.get(key) ?? 0
  // An option that would show nothing is switched off, unless it is the one already chosen.
  const isDeadEnd = (key: 'topic' | 'role' | 'level' | 'show', value: string) =>
    countOf(counts[key], value) === 0 && filters[key] !== value

  return (
    <div className={s.lib}>
      <div className={s.rail}>
        <div className={s.searchRow}>
        <form
          className={s.search}
          role="search"
          action={libraryPath(ui.locale)}
          method="get"
          onSubmit={(event) => {
            event.preventDefault()
            searchRef.current?.blur()
          }}
        >
          <label htmlFor="academy-search" className={s.srOnly}>
            {t.search}
          </label>
          <Search className={s.searchIcon} aria-hidden="true" />
          <input
            ref={searchRef}
            id="academy-search"
            className={s.searchInput}
            type="search"
            name="q"
            value={filters.q}
            onChange={(event) => set({ q: event.target.value })}
            onFocus={() => {
              // On phones the keyboard covers half the screen. Bring the search box to the top
              // so the results show under it while typing.
              if (window.matchMedia('(max-width: 63.99rem)').matches) {
                searchRef.current?.form?.scrollIntoView({ block: 'start' })
              }
            }}
            placeholder={t.search}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            maxLength={80}
          />
          {filters.q && (
            <button
              type="button"
              className={s.searchClear}
              aria-label={t.clearSearch}
              onClick={() => {
                set({ q: '' })
                searchRef.current?.focus()
              }}
            >
              <X aria-hidden="true" size={18} />
            </button>
          )}
        </form>
          <button
            type="button"
            className={s.filterBtn}
            aria-expanded={pickersOpen}
            aria-controls="academy-pickers"
            data-on={pickerCount > 0}
            onClick={() => setPickersOpen((open) => !open)}
          >
            <SlidersHorizontal aria-hidden="true" size={18} />
            <span>{pickerCount > 0 ? t.filtersOn(pickerCount) : t.filters}</span>
          </button>
        </div>

        {/* Phones and tablets */}
        <div className={s.selects} id="academy-pickers" data-open={pickersOpen}>
          <select
            className={s.select}
            aria-label={t.topic}
            data-on={filters.topic !== null}
            value={filters.topic ?? ''}
            onChange={(event) => set({ topic: (event.target.value || null) as AcademyTopic | null })}
          >
            <option value="">{t.allTopics}</option>
            {topics.map((topic) => (
              <option key={topic.slug} value={topic.slug} disabled={isDeadEnd('topic', topic.slug)}>
                {`${topic.name}${filters.topic === topic.slug ? '' : ` (${countOf(counts.topic, topic.slug)})`}`}
              </option>
            ))}
          </select>
          <select
            className={s.select}
            aria-label={t.role}
            data-on={filters.role !== null}
            value={filters.role ?? ''}
            onChange={(event) => set({ role: (event.target.value || null) as AcademyRole | null })}
          >
            <option value="">{t.allRoles}</option>
            {ROLE_ORDER.map((role) => (
              <option key={role} value={role} disabled={isDeadEnd('role', role)}>
                {`${ui.roleLabel[role]}${filters.role === role ? '' : ` (${countOf(counts.role, role)})`}`}
              </option>
            ))}
          </select>
          <select
            className={s.select}
            aria-label={t.level}
            data-on={filters.level !== null}
            value={filters.level ?? ''}
            onChange={(event) => set({ level: (event.target.value || null) as AcademyLevel | null })}
          >
            <option value="">{t.allLevels}</option>
            {LEVEL_ORDER.map((level) => (
              <option key={level} value={level} disabled={isDeadEnd('level', level)}>
                {`${ui.levelLabel[level]}${filters.level === level ? '' : ` (${countOf(counts.level, level)})`}`}
              </option>
            ))}
          </select>
          <select
            className={s.select}
            aria-label={t.viewedOrNot}
            data-on={filters.show !== null}
            value={filters.show ?? ''}
            onChange={(event) => set({ show: (event.target.value || null) as ViewedFilter | null })}
          >
            <option value="">{t.viewedOrNot}</option>
            {viewedOptions.map((option) => (
              <option key={option.value} value={option.value} disabled={ready && isDeadEnd('show', option.value)}>
                {`${option.label}${ready && filters.show !== option.value ? ` (${countOf(counts.show, option.value)})` : ''}`}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop */}
        <div className={s.railGroups}>
          <div className={s.group} role="group" aria-labelledby="filter-topic">
            <p id="filter-topic" className={s.groupLabel}>
              {t.topic}
            </p>
            <ul className={s.options}>
              {topics.map((topic) => {
                const count = countOf(counts.topic, topic.slug)
                return (
                  <li key={topic.slug}>
                    <button
                      type="button"
                      className={s.option}
                      aria-pressed={filters.topic === topic.slug}
                      disabled={count === 0 && filters.topic !== topic.slug}
                      onClick={() => toggle('topic', topic.slug)}
                    >
                      <span>{topic.name}</span>
                      <span className={s.optionCount}>
                        {count}
                        <span className={s.srOnly}>{t.countSuffix}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className={s.group} role="group" aria-labelledby="filter-role">
            <p id="filter-role" className={s.groupLabel}>
              {t.role}
            </p>
            <ul className={s.chips}>
              {ROLE_ORDER.map((role) => (
                <li key={role}>
                  <button
                    type="button"
                    className={s.chip}
                    aria-pressed={filters.role === role}
                    disabled={countOf(counts.role, role) === 0 && filters.role !== role}
                    onClick={() => toggle('role', role)}
                  >
                    {ui.roleLabel[role]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={s.group} role="group" aria-labelledby="filter-level">
            <p id="filter-level" className={s.groupLabel}>
              {t.level}
            </p>
            <ul className={s.chips}>
              {LEVEL_ORDER.map((level) => (
                <li key={level}>
                  <button
                    type="button"
                    className={s.chip}
                    aria-pressed={filters.level === level}
                    disabled={countOf(counts.level, level) === 0 && filters.level !== level}
                    onClick={() => toggle('level', level)}
                  >
                    {ui.levelLabel[level]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={s.group} role="group" aria-labelledby="filter-viewed">
            <p id="filter-viewed" className={s.groupLabel}>
              {t.yourProgress}
            </p>
            <ul className={s.chips}>
              {viewedOptions.map((option) => (
                <li key={option.value}>
                  <button
                    type="button"
                    className={s.chip}
                    aria-pressed={filters.show === option.value}
                    disabled={ready && countOf(counts.show, option.value) === 0 && filters.show !== option.value}
                    onClick={() => toggle('show', option.value)}
                  >
                    {option.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={s.results}>
        <div className={s.tagBar} role="group" aria-labelledby="filter-tags">
          <p id="filter-tags" className={s.tagBarLabel}>
            {t.tags}
          </p>
          <ul className={s.chips}>
            {tagChips.map((tag) => (
              <li key={tag}>
                <button
                  type="button"
                  className={s.chip}
                  aria-pressed={filters.tag === tag}
                  disabled={countOf(counts.tag, tag) === 0 && filters.tag !== tag}
                  onClick={() => toggle('tag', tag)}
                >
                  {ui.tagLabel(tag)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.status}>
          <p role="status">
            {filtered ? t.statusFiltered(hits.length, entries.length, query) : t.statusAll(entries.length)}
          </p>
          {filtered && (
            <div className={s.statusActions}>
              {hits.length > 0 && (
                <button type="button" className={s.textBtn} onClick={copyLink}>
                  <span aria-live="polite">
                    {copy === 'copied' ? t.linkCopied : copy === 'failed' ? t.copyFailed : t.copyLink}
                  </span>
                </button>
              )}
              <button type="button" className={s.textBtn} onClick={clearAll}>
                {t.clearAll}
              </button>
            </div>
          )}
        </div>

        {hits.length === 0 ? (
          <div className={s.empty}>
            <h2 className={s.h2}>{t.emptyTitle}</h2>
            <p>
              {query
                ? t.emptyQuery(query, filtersToQuery({ ...filters, q: '' }) !== '')
                : filters.show === 'todo'
                  ? t.emptyTodo
                  : t.emptyFilters}
            </p>
            <div className={s.emptyActions}>
              {query && filtersToQuery({ ...filters, q: '' }) !== '' && (
                <button type="button" className={s.btn} onClick={() => set({ ...EMPTY_FILTERS, q: filters.q })}>
                  {t.searchAll}
                </button>
              )}
              <button type="button" className={`${s.btn} ${s.btnSolid}`} onClick={clearAll}>
                {t.showAll(entries.length)}
              </button>
            </div>
          </div>
        ) : query ? (
          // A search: best match first.
          <div className={s.flat}>
            <h2 className={s.srOnly}>{t.searchResults}</h2>
            <ol className={s.rows}>
              {hits.map((hit) => (
                <GuideRow key={hit.entry.slug} guide={hit.entry} q={query} reason={hit.reason} />
              ))}
            </ol>
          </div>
        ) : (
          // Browsing: grouped by topic, in learning order.
          topics.map((topic) => {
            const inTopic = hits.filter((hit) => hit.entry.topic === topic.slug)
            if (inTopic.length === 0) return null
            const seconds = inTopic.reduce((sum, hit) => sum + hit.entry.seconds, 0)
            return (
              <section key={topic.slug} className={s.topic} aria-labelledby={`topic-${topic.slug}`}>
                <div className={s.topicHead}>
                  <h2 id={`topic-${topic.slug}`} className={s.h2}>
                    {topicName(topic.slug)}
                  </h2>
                  <p className={s.topicMeta}>
                    {ui.guideCount(inTopic.length)} · {ui.formatMinutes(seconds)}
                  </p>
                </div>
                <p className={s.topicNote}>{topic.description}</p>
                <ol className={s.rows}>
                  {inTopic.map((hit) => (
                    <GuideRow key={hit.entry.slug} guide={hit.entry} />
                  ))}
                </ol>
              </section>
            )
          })
        )}
      </div>
    </div>
  )
}
