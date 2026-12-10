"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, Search } from "lucide-react";
import type { HistoryYear } from "./history";
import { formatHistoryDate } from "./history-date";
import styles from "./history.module.css";

const periods = [
  { first: 2024, last: 2026, topic: "Reading and education" },
  { first: 2020, last: 2023, topic: "The SeeSo years" },
  { first: 2014, last: 2019, topic: "Early eye tracking research" },
];

function linkEachSourceOnce(years: HistoryYear[]) {
  const linkedSources = new Set<string>();
  return years.map(({ year, events }) => ({
    year,
    events: events.map(event => {
      const showSourceLink = !linkedSources.has(event.source);
      linkedSources.add(event.source);
      return { ...event, showSourceLink };
    }),
  }));
}

export default function ArchiveRecords({ years }: { years: HistoryYear[] }) {
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtering = terms.length > 0;
  const visible = filtering ? years.map(({ year, events }) => ({
    year,
    events: events.filter(event => {
      const content = `${year} ${event.date} ${event.text}`.toLowerCase();
      return terms.every(term => content.includes(term));
    }),
  })).filter(group => group.events.length > 0) : years;
  const total = visible.reduce((sum, group) => sum + group.events.length, 0);
  const linkedYears = linkEachSourceOnce(visible);

  return <div className={`vc-shell ${styles.directory}`} id="archive">
    <aside className={styles.tools} aria-label="Find a company record">
      <label className={styles.searchLabel} htmlFor="archive-search">Search the archive</label>
      <div className={styles.searchField}>
        <Search size={16} aria-hidden="true" />
        <input id="archive-search" type="search" placeholder="Product, partner or year"
          value={query} onChange={event => setQuery(event.target.value)} />
      </div>
      <p className={styles.resultCount} role="status">
        {filtering ? `${total} matching ${total === 1 ? "record" : "records"}` : `${total} records`}
      </p>
      {total > 0 && <nav className={styles.periods} aria-labelledby="periods-title">
        <p id="periods-title">Browse by period</p>
        <ul>
          {periods.map(({ first, last, topic }) => {
            const start = visible.find(group => group.year >= first && group.year <= last);
            if (!start) return null;
            return <li key={first}>
              <a href={`#year-${start.year}`}>
                <span><strong>{first}–{last}</strong><small>{topic}</small></span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </li>;
          })}
        </ul>
      </nav>}
      <a className={styles.notesLink} href="#source-notes">Sources and selection <ArrowDown size={13} aria-hidden="true" /></a>
    </aside>

    {total === 0 ? <div className={styles.empty}>
      <p>No records match “{query.trim()}”.</p>
      <button type="button" onClick={() => { setQuery(""); document.getElementById("archive-search")?.focus(); }}>Clear search</button>
    </div> : <ol className={styles.years} role="list" aria-label="Company history, newest first">
      {linkedYears.map(({ year, events }) => (
        <li key={year} id={`year-${year}`} className={styles.year} tabIndex={-1}>
          <h2>{year}</h2>
          <ul className={styles.events} role="list" aria-label={`Milestones in ${year}`}>
            {events.map(event => {
              const details = <span>
                {event.date.length > 4 && <time dateTime={event.date}>{formatHistoryDate(event.date)}</time>}
                <span>{event.text}</span>
              </span>;
              return <li key={event.text} id={event.id}>
                {event.showSourceLink ? <a href={event.source}>
                  {details}
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> (source)</span>
                </a> : <div className={styles.eventText}>{details}</div>}
              </li>;
            })}
          </ul>
        </li>
      ))}
    </ol>}
  </div>;
}
