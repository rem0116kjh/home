import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, ArrowUpRight } from "lucide-react";
import boothPhoto from "../assets/visualcamp-mwc-barcelona-2022.webp";
import { SiteFooter, SiteHeader } from "../site-navigation";
import { companyHistory, mwcBarcelona } from "./history";
import ArchiveRecords from "./ArchiveRecords";
import styles from "./history.module.css";

export const metadata: Metadata = {
  title: "Official company history | VisualCamp",
  description: "Explore VisualCamp’s company news, research, partnerships, product launches and awards from 2014 through December 2026.",
};

export default function CompanyHistoryPage() {
  return (
    <div id="top" className={`vc ${styles.archive}`}>
      <SiteHeader />
      <main id="main">
        <div className={styles.hero}>
          <div className={`vc-shell ${styles.heroLayout}`}>
            <div className={styles.intro}>
              <Link className={styles.backLink} href="/#milestones">
                <ArrowLeft size={16} aria-hidden="true" /> Back to milestones
              </Link>
              <h1 className={styles.title}>Official company <em>history</em></h1>
              <p>In 2015, VisualCamp built software that let people type with their eyes. Today its reading tools show teachers where a student pauses or reads a sentence again.</p>
            </div>
            <figure className={styles.photo}>
              <Image src={boothPhoto} alt="A visitor tries a tablet at VisualCamp’s eye tracking booth." unoptimized loading="eager" />
              <figcaption>
                <a href={mwcBarcelona}>Eye tracking demo at MWC Barcelona, 2022 <ArrowUpRight size={14} aria-hidden="true" /></a>
              </figcaption>
            </figure>
          </div>
        </div>

        <ArchiveRecords years={companyHistory} />
        <div id="source-notes" className={styles.notes}>
          <div className="vc-shell">
            <h2>Sources and selection</h2>
            <p>The archive covers public records available by December 3, 2026. The Korean and English newsrooms list the same 54 posts. We also reviewed 35 posts from the company’s earlier blogs, 92 ReadAI and READ for School posts, and releases from partners, researchers and award organizers. Only part of the company’s separate Notion blog was accessible.</p>
            <p>Each record links to its source and uses the event date where available. CES awards appear under their exhibition year. Translations and repeat announcements share an entry. The source review explains which articles were combined or left out, including local academy profiles, expired offers and tenders.</p>
            <p>Some services have no published launch date. As of December 3, VisualCamp offers one-to-one Korean and English reading lessons through <a href="https://www.readsky.kr/">Read SKY <ArrowUpRight size={13} aria-hidden="true" /></a>.</p>
            <div className={styles.references}>
              <a href="./source-review.csv" download>Download the source review <span>(CSV, Korean notes)</span> <ArrowDownToLine size={15} aria-hidden="true" /></a>
              <a href="https://visual.camp/news-visualcamp/">VisualCamp newsroom <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
