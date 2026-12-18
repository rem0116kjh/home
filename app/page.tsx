"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import {
  motion, useInView, useMotionValue, useMotionValueEvent, useScroll, useTransform,
  type MotionValue,
} from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, CornerUpLeft, Globe, Mail,
  CameraOff, NotebookPen, Pause, Play, SkipBack, X,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "./site-navigation";
import { classroomProducts, type EducationProduct } from "./products";
import { hqEmail } from "./contactus/offices";
import { latestNews } from "./company-history/latest-news";
import { formatHistoryDate } from "./company-history/history-date";
import visualCampLogo from "./assets/visualcamp-logo.png";
import tabletReaderImage from "./assets/visualcamp-ipad-pro-11-reader.webp";
import gitexPhoto from "./assets/visualcamp-gitex-2022.webp";
import schoolWordmark from "./assets/read-for-school-wordmark.webp";

type Layer = "path" | "heat" | "story";
const platforms = ["iOS", "Android", "Web", "Unity", "Windows", "macOS"] as const;
const companyMilestones = [
  { year: "2014", event: "VisualCamp is founded and begins research into mobile eye tracking." },
  { year: "2020", event: "The company establishes a U.S. corporation." },
  { year: "2021", event: "VisualCamp wins a Global Mobile Award at MWC." },
  { year: "2022–2023", event: "SeeSo SDK and SeeSo Edu earn CES Innovation Awards in consecutive years." },
  { year: "2024–2025", event: "READ for School launches in 2024, followed by ReadAI for private academies in 2025." },
  { year: "2026", event: "VisualCamp launches ReadClass for English reading and Cheonjimun for the reading section of Korea’s college entrance exam." },
] as const;

type Demo = "gaze" | EducationProduct;
type OpenDemo = (trigger: HTMLButtonElement, demo: Demo) => void;

// Word offsets and dwell times (ms) for a simulated English reading session.
type Stop = [offset: number, dwell: number, cue?: "question" | "reread"];
function createReading(title: string, paragraphs: string[], groups: { paragraph: number; stops: Stop[] }[]) {
  const passage = paragraphs.map(paragraph => paragraph.split(" "));
  const words = passage.flat();
  const paragraphStarts = passage.map((_, i) => passage.slice(0, i).flat().length);
  let elapsed = 0;
  let previousWord = -1;
  const timed = groups.flatMap(group => group.stops.map(([offset, dwell, cue]) => {
    const word = paragraphStarts[group.paragraph] + offset;
    const returning = word < previousWord;
    const start = elapsed;
    const depart = start + dwell;
    elapsed = depart + 75; // Brief movement between fixations.
    previousWord = word;
    return { word, dwell, returning, start, depart, cue };
  }));
  const duration = timed[timed.length - 1].depart;
  const visits = timed.map(v => ({ ...v, start: v.start / duration, depart: v.depart / duration }));
  const questionVisit = visits.find(visit => visit.cue === "question")!;
  const returnVisitIndex = visits.findIndex(visit => visit.cue === "reread");
  const returnVisit = visits[returnVisitIndex];
  return {
    title, passage, words, paragraphStarts, duration, visits, questionVisit, returnVisitIndex, returnVisit,
    beforeReturn: visits[returnVisitIndex - 1],
    visitsByWord: words.map((_, i) => visits.filter(visit => visit.word === i)),
    readingTimes: visits.flatMap(v => [v.start, v.depart]),
    questionPause: (questionVisit.start + questionVisit.depart) / 2,
    returnPause: (returnVisit.start + returnVisit.depart) / 2,
  };
}
type Reading = ReturnType<typeof createReading>;
function fixationAt(reading: Reading, time: number) {
  const next = reading.visits.findIndex(visit => visit.start > time);
  return next === -1 ? reading.visits.length - 1 : Math.max(0, next - 1);
}
// Quoted words drop their trailing punctuation.
const bare = (word: string) => word.replace(/[^\p{L}]+$/u, "");

// The gaze demo, reading report, and education previews share this session.
const demoReading = createReading("Why Honeybees Dance", [
  "How does a honeybee tell its sisters where to find flowers? It dances. Back at the hive, it walks a quick figure eight on the comb.",
  "The dance points the way.",
  "The longer the bee waggles, the farther away the flowers are. Other bees follow the steps and fly straight to the food.",
], [
  { paragraph: 0, stops: [[0, 320], [3, 460], [4, 350], [6, 520], [7, 300], [9, 380], [10, 1120, "question"], [12, 610], [13, 330], [16, 450], [18, 400], [21, 470], [22, 380], [25, 620]] },
  { paragraph: 1, stops: [[1, 420], [2, 480], [4, 560]] },
  { paragraph: 2, stops: [[1, 420], [3, 380], [4, 560]] },
  { paragraph: 1, stops: [[1, 840, "reread"], [2, 480]] }, // Back from “waggles” to “dance”.
  { paragraph: 2, stops: [[6, 520], [9, 480], [10, 330], [11, 350], [12, 330], [13, 450], [15, 520], [17, 380], [18, 440], [21, 700]] },
]);
const laptopReading = createReading("Why Is the Sea Salty?", [
  "Why is the sea salty when rivers taste fresh? Rain wears down rocks on land, and rivers carry tiny bits of salt to the sea.",
  "The sun warms the water.",
  "Water rises into the air, but the salt stays behind. Over millions of years, the ocean has grown saltier and saltier.",
], [
  { paragraph: 0, stops: [[0, 330], [3, 420], [4, 520], [6, 450], [7, 360], [8, 1120, "question"], [9, 520], [10, 380], [12, 450], [14, 420], [16, 360], [17, 400], [19, 330], [21, 560], [24, 600]] },
  { paragraph: 1, stops: [[1, 380], [2, 520], [4, 470]] },
  { paragraph: 2, stops: [[0, 460], [1, 520]] },
  { paragraph: 1, stops: [[2, 840, "reread"], [4, 420]] }, // Back from “rises” to “warms”.
  { paragraph: 2, stops: [[4, 400], [7, 560], [8, 380], [9, 470], [11, 520], [13, 380], [15, 450], [17, 360], [18, 520], [20, 700]] },
]);
const phoneReading = createReading("How Owls Hunt in the Dark", [
  "How can an owl catch a mouse in the dark? It listens. One ear sits a little higher than the other.",
  "Sound reaches each ear at a different moment.",
  "The owl’s brain compares the two and finds the exact spot. Then it swoops down without making a sound.",
], [
  { paragraph: 0, stops: [[0, 320], [3, 450], [4, 380], [6, 520], [9, 1120, "question"], [11, 620], [13, 420], [14, 330], [17, 480], [20, 560]] },
  { paragraph: 1, stops: [[0, 420], [1, 380], [3, 450], [6, 560], [7, 420]] },
  { paragraph: 2, stops: [[1, 460], [2, 380], [3, 560]] },
  { paragraph: 1, stops: [[6, 840, "reread"], [7, 480]] }, // Back from “compares” to “different”.
  { paragraph: 2, stops: [[5, 420], [7, 450], [9, 380], [10, 520], [11, 330], [13, 560], [15, 420], [16, 360], [18, 700]] },
]);
const easing = [0.22, 1, 0.36, 1] as const;

const chapters = [
  { device: "tablet", start: 0, jump: .28, label: "Ad comparison", kicker: "Eyedid", lead: "The name or the price,", emphasis: "which comes first?",
    copy: "A design team compares two versions of the same ad. Follow the gaze path to see which detail the viewer noticed first.", snapshot: 1 },
  { device: "laptop", start: .36, jump: .50, label: "Pauses", kicker: "Reading with a webcam", lead: "Where does", emphasis: "a reader pause?",
    copy: "The orange line follows a reader through the passage. Each circle marks a pause. Watch the circle grow as the reader lingers at the end of the question.", snapshot: laptopReading.questionPause },
  { device: "phones", start: .68, jump: .87, label: "Rereading", kicker: "Mobile reading", lead: "Which word did", emphasis: "the reader revisit?",
    copy: `The reader gets to “${bare(phoneReading.words[phoneReading.beforeReturn.word])}” and looks back at “${bare(phoneReading.words[phoneReading.returnVisit.word])}”. The dashed blue line connects those two words on both phones.`, snapshot: phoneReading.returnPause },
] as const;
type Chapter = (typeof chapters)[number];
const chapterModels = {
  tablet: "iPad Pro 11-inch",
  laptop: "MacBook Pro 14-inch (M6 Pro) · Concept",
  phones: "iPhone 18 Pro Max · Galaxy S26 Ultra",
} as const;
const educationTabletModel = "iPad Pro 11-inch (M5)";
const educationStops = { readai: .32, school: .76 };
const sceneTransition = { duration: .3, ease: easing };
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const smoothWheelQuery = "(any-pointer: fine) and (prefers-reduced-motion: no-preference)";
const stackedStoryQuery = reducedMotionQuery + ", (max-height: 560px), (max-width: 639px) and (max-height: 650px), (max-aspect-ratio: 2/5)";
const serverMediaMatch = () => false;
function useMediaMatch(query: string) {
  const subscribe = useCallback((notify: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", notify);
    return () => media.removeEventListener("change", notify);
  }, [query]);
  const snapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  return useSyncExternalStore(subscribe, snapshot, serverMediaMatch);
}
function useReducedMotion() {
  return useMediaMatch(reducedMotionQuery);
}

function CompanyProfile() {
  return (
    <section id="company" className="vc-company" aria-labelledby="company-title">
      <div className="vc-shell">
        <div className="vc-company-profile">
          <div className="vc-company-copy">
            <h2 id="company-title">About VisualCamp</h2>
            <p className="vc-company-lead">VisualCamp develops AI eye tracking software for mobile interfaces, research, and education.</p>
            <p>The team set out to bring eye tracking to the cameras people already own. Developers can use its Eyedid SDK (formerly SeeSo) to let readers turn a page with their eyes. VisualCamp’s reading tools show teachers where students pause or reread a word.</p>
            <dl className="vc-company-facts">
              <div><dt>Headquarters</dt><dd>Seoul, South Korea</dd></div>
              <div><dt>Co-founders</dt><dd>Yunchan Suk and Jaeseung Park</dd></div>
            </dl>
            <nav className="vc-company-products" aria-label="Education product websites">
              {classroomProducts.map(product => (
                <a key={product.key} href={product.homepage}>{product.short} <ArrowUpRight size={15} aria-hidden="true" /></a>
              ))}
            </nav>
          </div>
          <figure className="vc-company-photo">
            <Image src={gitexPhoto} alt="A VisualCamp representative holding the award onstage with the presenters." unoptimized />
            <figcaption>Future Innovators Award at GITEX 2022, Dubai</figcaption>
          </figure>
        </div>
        <div id="milestones" className="vc-company-history">
          <div className="vc-history-heading">
            <h3>Selected milestones</h3>
            <Link href="/company-history/">Official company history <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <ol className="vc-milestones">
            {companyMilestones.map(({ year, event }) => <li key={year}><span>{year}</span><p>{event}</p></li>)}
          </ol>
        </div>
        <section id="company-news" className="vc-company-news" aria-labelledby="latest-news-title">
          <div className="vc-history-heading">
            <h3 id="latest-news-title">Latest news</h3>
            <Link href="/company-history/#archive">Browse all news <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <ul>
            {latestNews.map(({ id, date, headline }) => (
              <li key={id}>
                <time dateTime={date}>{formatHistoryDate(date)}, {date.slice(0, 4)}</time>
                <Link href={`/company-history/#${id}`}>{headline} <ArrowRight size={15} aria-hidden="true" /></Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

function PlatformMark({ name }: { name: (typeof platforms)[number] }) {
  if (name === "Web") return <Globe size={22} strokeWidth={1.55} aria-hidden="true" />;
  if (name === "Windows") return <i className="vc-windows" aria-hidden="true" />;
  if (name === "Android") return <i className="vc-android" aria-hidden="true"><i /></i>;
  if (name === "Unity") return (
    <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
      <path d="m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z" />
    </svg>
  );
  return null;
}

function Platforms() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="platforms" aria-label="SDK platforms" className="vc-platforms">
      <div className="vc-platform-window">
        <div className="vc-platform-track" data-paused={paused}>
          {[0, 1].map(copy => (
            <ul key={copy} className="vc-platform-cycle" role="list" aria-hidden={copy === 1 || undefined}>
              {platforms.map(name => <li key={name}><PlatformMark name={name} /><span>{name}</span></li>)}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" className="vc-platform-toggle vc-icon-button"
        aria-label={paused ? "Resume platform animation" : "Pause platform animation"} onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      </button>
    </section>
  );
}

type WordBox = { left: number; top: number; width: number; height: number };

function elapsedDwell(reading: Reading, visit: Reading["visits"][number], time: number) {
  return Math.max(0, Math.min(time, visit.depart) - visit.start) * reading.duration;
}

function wordWarmth(reading: Reading, index: number, time: number) {
  const dwell = reading.visitsByWord[index].reduce((sum, visit) => sum + elapsedDwell(reading, visit, time), 0);
  return Math.min(.85, dwell / 1250);
}

function WordHeat({ reading, index, progress }: { reading: Reading; index: number; progress: MotionValue<number> }) {
  const warmth = useTransform(progress, time => wordWarmth(reading, index, time));
  return <motion.i aria-hidden="true" className="vc-phrase-heat" style={{ opacity: warmth }} />;
}

function ReturnHighlight({ from, to }: { from: WordBox; to: WordBox }) {
  const startX = from.left + from.width / 2;
  const startY = from.top + from.height * .16;
  const endX = to.left + to.width / 2;
  const endY = to.top + to.height * .84;
  const middleY = (startY + endY) / 2;

  return <g className="vc-return-highlight">
    <path d={`M ${startX} ${startY} C ${startX} ${middleY}, ${endX} ${middleY}, ${endX} ${endY}`} />
    <circle cx={startX} cy={startY} r={2.3} />
    <circle className="vc-return-arrival" cx={endX} cy={endY} r={3.2} />
  </g>;
}

function Scanpath({ reading, boxes, progress, current, focusReturn = false }: {
  reading: Reading; boxes: WordBox[]; progress: MotionValue<number>; current: number; focusReturn?: boolean;
}) {
  const points = useMemo(() => reading.visits.map((visit, i) => {
    const box = boxes[visit.word];
    // Small, repeatable offsets keep separate visits to the same word distinguishable after reflow.
    // Points sit in the leading below the word so the path never strikes through the text.
    return {
      x: box.left + box.width * (.37 + (i % 5) * .065),
      y: box.top + box.height * (.82 + ((i * 3) % 5) * .02),
      radius: box.height * .17 * Math.sqrt(visit.dwell / 360),
      direction: visit.returning ? "backward" : "forward",
    };
  }), [reading, boxes]);
  const coordinates = useMemo(() => ({
    x: points.flatMap(p => [p.x, p.x]), y: points.flatMap(p => [p.y, p.y]),
  }), [points]);
  const x = useTransform(progress, reading.readingTimes, coordinates.x);
  const y = useTransform(progress, reading.readingTimes, coordinates.y);
  const radius = useTransform(progress, time => {
    const i = fixationAt(reading, time), visit = reading.visits[i];
    const dwell = Math.min(1, Math.max(0, (time - visit.start) / (visit.depart - visit.start)));
    return points[i].radius * Math.sqrt(.12 + .88 * dwell);
  });
  const ink = useTransform(progress, time => {
    const i = fixationAt(reading, time), visit = reading.visits[i];
    const target = time > visit.depart ? reading.visits[i + 1] ?? visit : visit;
    return target.returning ? "var(--vc-backward)" : "var(--vc-forward)";
  });
  const head = points[current], next = points[current + 1];
  return (
    <>
      <g className="vc-trace-lines">
        {points.slice(1, current + 1).map((point, i) => (
          <line key={i} data-direction={point.direction} data-highlighted-return={i + 1 === reading.returnVisitIndex || undefined}
            x1={points[i].x} y1={points[i].y} x2={point.x} y2={point.y} />
        ))}
        {next && <motion.line className="vc-travel" data-direction={next.direction}
          x1={head.x} y1={head.y} x2={x} y2={y} />}
      </g>
      <g className="vc-fixations">
        {points.slice(0, current).map((point, i) => (
          <circle key={i} data-fixation={i} data-direction={point.direction} data-highlighted-return={i === reading.returnVisitIndex || undefined}
            cx={point.x} cy={point.y} r={point.radius} />
        ))}
        <motion.circle data-fixation={current} data-direction={head.direction} cx={head.x} cy={head.y} r={radius} />
      </g>
      <motion.circle className="vc-trace-head" cx={x} cy={y} r={Math.max(2, boxes[0].height * .095)} style={{ fill: ink }} />
      {focusReturn && <ReturnHighlight from={boxes[reading.beforeReturn.word]} to={boxes[reading.returnVisit.word]} />}
    </>
  );
}

function TraceLegend({ layer = "path" }: { layer?: Layer | "report" }) {
  return <div className="vc-trace-legend">
    {(layer === "heat" || layer === "report") && <span><i className="vc-heat-swatch" />Darker means a longer pause</span>}
    {layer !== "heat" && <>
      <span><i className="vc-line-key" />Reading forward</span>
      <span><i className="vc-line-key vc-back-key" />Rereading</span>
      <span className="vc-size-key">Larger circle, longer pause</span>
    </>}
  </div>;
}

function TrackingScreen({ reading, progress, layer = "path", control, device = chapterModels.tablet, handset = false, followWord = handset, imageTime, focusReturn = false }: {
  reading: Reading; progress: MotionValue<number>; layer?: Layer; control?: ReactNode; device?: string; handset?: boolean; followWord?: boolean; imageTime?: number;
  focusReturn?: boolean;
}) {
  const textBlock = useRef<HTMLDivElement>(null);
  const readingWindow = useRef<HTMLDivElement>(null);
  const [boxes, setBoxes] = useState<WordBox[]>([]);
  useEffect(() => {
    const block = textBlock.current;
    if (!block) return;
    const wordElements = Array.from(block.querySelectorAll<HTMLElement>("[data-word]"));
    const measure = () => {
      if (block.offsetWidth === 0) return;
      // Layout offsets stay in the reading page's own space on tilted devices.
      const next = wordElements.map(word => ({
        left: word.offsetLeft, top: word.offsetTop, width: word.offsetWidth, height: word.offsetHeight,
      }));
      setBoxes(previous => {
        const unchanged = previous.length === next.length && previous.every((box, index) => {
          const { left, top, width, height } = next[index];
          return box.left === left && box.top === top && box.width === width && box.height === height;
        });
        return unchanged ? previous : next;
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(block);
    document.fonts.addEventListener("loadingdone", measure);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, []);
  const step = useTransform(progress, time => fixationAt(reading, time));
  const [current, setCurrent] = useState(() => step.get());
  useMotionValueEvent(step, "change", setCurrent);
  const currentWord = reading.visits[current].word;
  const measured = boxes.length === reading.words.length;
  const imageReady = imageTime !== undefined && measured;
  useEffect(() => {
    const viewport = readingWindow.current;
    const word = boxes[currentWord];
    if (!followWord || !viewport || !word) return;
    viewport.scrollTop = Math.max(0, word.top + (word.height - viewport.clientHeight) / 2);
  }, [boxes, currentWord, followWord]);
  return (
    <div className="vc-screen" role="group" aria-label={`${reading.title}, ${device} gaze sample`}>
      <div className="vc-reader">
        <div className="vc-reader-top">
          <div><span className="vc-reading-label">{handset ? "Sample passage" : "Reading passage"}</span><p className="vc-reading-title">{reading.title}</p></div>
          {!handset && <span className="vc-reading-example">Sample</span>}
        </div>
        <div className="vc-reader-page">
          {!handset && <TraceLegend layer={imageTime === undefined ? layer : "report"} />}
          <div className="vc-reading-window" ref={readingWindow}><div className="vc-reading-text" ref={textBlock}
            data-image-ready={imageReady || undefined} data-return-focus={focusReturn || undefined}>
            {reading.passage.map((line, paragraph) => <p key={paragraph}>
              {line.map((text, i) => {
                const word = reading.paragraphStarts[paragraph] + i;
                return (
                  <Fragment key={word}>
                    <span className="vc-phrase" data-word={word} data-current={(!focusReturn && word === currentWord) || undefined}
                      data-return-destination={(focusReturn && word === reading.returnVisit.word) || undefined}>
                      {imageTime === undefined && layer !== "path" && <WordHeat reading={reading} index={word} progress={progress} />}
                      {text}
                    </span>{i < line.length - 1 ? " " : ""}
                  </Fragment>
                );
              })}
            </p>)}
            {imageReady && <svg className="vc-record-image" role="img" aria-label={`Reading heatmap and gaze path for ${reading.title}`}>
              <defs><radialGradient id="vc-report-warmth"><stop stopColor="#e98c3c" /><stop offset=".62" stopColor="#ffc483" /><stop offset="1" stopColor="#ffc483" stopOpacity="0" /></radialGradient></defs>
              {boxes.map((box, i) => <ellipse key={i} data-heat-word={i} cx={box.left + box.width / 2} cy={box.top + box.height / 2}
                rx={box.width * .55} ry={box.height * .43} fill="url(#vc-report-warmth)" opacity={wordWarmth(reading, i, imageTime) * .7} />)}
              <Scanpath reading={reading} boxes={boxes} progress={progress} current={current} />
              {boxes.map((box, i) => <text key={i} x={box.left} y={box.top + box.height / 2} dominantBaseline="central">{reading.words[i]}</text>)}
            </svg>}
            {imageTime === undefined && layer !== "heat" && measured && <svg className="vc-scanpath" aria-hidden="true" focusable="false">
              <Scanpath reading={reading} boxes={boxes} progress={progress} current={current} focusReturn={focusReturn} />
            </svg>}
          </div></div>
        </div>
        {control && <div className="vc-reader-bottom">{control}</div>}
      </div>
    </div>
  );
}

function playbackTime(ms: number) {
  const seconds = Math.floor(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function PlaybackControls({ progress, playing, toggle, seek }: {
  progress: MotionValue<number>; playing: boolean; toggle: () => void; seek: (time: number) => void;
}) {
  const percent = useTransform(progress, p => p >= 1 ? 100 : Math.min(99, Math.round(p * 100)));
  const [position, setPosition] = useState(() => percent.get());
  useMotionValueEvent(percent, "change", setPosition);
  const elapsed = playbackTime(demoReading.duration * position / 100);
  const total = playbackTime(demoReading.duration);
  return (
    <div className="vc-player" role="group" aria-label="Gaze playback">
      <div className="vc-player-buttons">
        <button type="button" aria-label="Rewind to the start" onClick={() => seek(0)}><SkipBack size={15} /></button>
        <button type="button" className="vc-playback" onClick={toggle} aria-label={playing ? "Pause playback" : "Play recording"}>
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
        </button>
      </div>
      <input className="vc-scrubber" type="range" min={0} max={100} step={1} value={position}
        aria-label="Playback position" aria-valuetext={`${elapsed} of ${total}`}
        style={{ "--played": `${position}%` } as CSSProperties}
        onChange={event => { const value = event.currentTarget.valueAsNumber; setPosition(value); seek(value / 100); }} />
      <span className="vc-playback-time" aria-hidden="true">{elapsed}<span> / {total}</span></span>
    </div>
  );
}

function Playback({ layer = "path", active = true, startAt = 0, position }: {
  layer?: Layer; active?: boolean; startAt?: number; position?: MotionValue<number>;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame);
  const reduced = useReducedMotion();
  const [override, setOverride] = useState<boolean | null>(null);
  const playing = override ?? !reduced;
  const ownPosition = useMotionValue(startAt);
  const progress = position ?? ownPosition;
  const atEnd = useTransform(progress, time => time >= 1);
  const [finished, setFinished] = useState(() => atEnd.get());
  useMotionValueEvent(atEnd, "change", setFinished);
  useEffect(() => {
    if (!visible || !active || !playing) return;
    let id: number;
    let previous: number | undefined;
    const tick = (time: number) => {
      if (previous !== undefined) {
        const next = Math.min(1, progress.get() + Math.min(time - previous, 80) / demoReading.duration);
        progress.set(next);
        if (next === 1) { setOverride(false); return; }
      }
      previous = time;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [visible, active, playing, progress]);
  return (
    <div className="vc-playback-frame" ref={frame}>
      <TrackingScreen reading={demoReading} progress={progress} layer={layer} followWord focusReturn={finished && layer === "path"} control={
        <PlaybackControls progress={progress} playing={playing}
          seek={time => { setOverride(false); progress.set(time); }}
          toggle={() => { if (!playing && progress.get() >= 1) progress.set(0); setOverride(!playing); }} />
      } />
    </div>
  );
}

function Tablet({ children, model = chapterModels.tablet, angled = false, portrait = false }: {
  children: ReactNode; model?: string; angled?: boolean; portrait?: boolean;
}) {
  return (
    <div className={angled ? "vc-tablet vc-tablet-angled" : "vc-tablet"} data-portrait={portrait || undefined} role="group" aria-label={`${model} preview`}>
      <i className="vc-camera" aria-hidden="true" />
      <div className="vc-ipad-display">{children}</div>
    </div>
  );
}

function Laptop({ progress }: { progress: MotionValue<number> }) {
  return <div className="vc-laptop" role="group" aria-label={`${chapterModels.laptop} preview`}>
    <div className="vc-laptop-lid">
      <i className="vc-camera" aria-hidden="true" />
      <TrackingScreen reading={laptopReading} progress={progress} device={chapterModels.laptop} layer="story" followWord />
    </div>
    <div className="vc-laptop-base" aria-hidden="true">
      <div className="vc-laptop-deck">
        <i className="vc-laptop-keys" /><i className="vc-laptop-pad" />
      </div>
    </div>
  </div>;
}

function AdComparison({ progress }: { progress: MotionValue<number> }) {
  const first = useTransform(progress, [0, .2, 1], [0, 1, 1]);
  const route = useTransform(progress, [.25, .65], [0, 1]);
  const second = useTransform(progress, [.56, .74], [0, 1]);
  return <div className="vc-screen vc-ad-screen" role="group" aria-label="Eyedid ad comparison example">
    <div className="vc-ad-page">
      <header className="vc-ad-header">
        <div><p className="vc-reading-label">Eyedid</p><p className="vc-reading-title">Comparing two ads</p></div>
        <span className="vc-reading-example">Sample</span>
      </header>
      <div className="vc-ad-grid">
        {(["A", "B"] as const).map(version => {
          const priceFirst = version === "A";
          return <figure key={version} className="vc-ad-version" aria-label={`Ad ${version}`}>
            <div className="vc-ad-poster">
              <div className="vc-ad-photo" role="img" aria-label="A whole wheat loaf with two slices">
                <span aria-hidden="true">Ad {version}</span>
              </div>
              <div className="vc-ad-type">
                <strong><span><motion.i aria-hidden="true" style={{ opacity: first }} />{priceFirst ? "₩6,800" : "Daily Wheat"}</span></strong>
                <small><span><motion.i aria-hidden="true" style={{ opacity: second }} />{priceFirst ? "Daily Wheat" : "₩6,800"}</span></small>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <motion.path d="M 28 28 L 19 75" fill="none" vectorEffect="non-scaling-stroke" style={{ pathLength: route }} />
                </svg>
                <motion.b aria-hidden="true" className="vc-ad-ring" style={{ opacity: first }} />
                <motion.b aria-hidden="true" className="vc-ad-ring vc-ad-ring-last" style={{ opacity: second }} />
              </div>
            </div>
            <figcaption>
              {priceFirst ? "Price" : "Name"} <ArrowRight size={14} aria-label="then" /> {priceFirst ? "Name" : "Price"}
            </figcaption>
          </figure>;
        })}
      </div>
      <p className="vc-ad-decision">For a campaign introducing the name, the team picks <strong>Ad B</strong>.</p>
    </div>
  </div>;
}

function PhonePair({ progress, leftTravel, rightTravel }: {
  progress: MotionValue<number>; leftTravel?: MotionValue<string>; rightTravel?: MotionValue<string>;
}) {
  return <div className="vc-phone-pair">
    {(["iPhone 18 Pro Max", "Galaxy S26 Ultra"] as const).map((name, i) => (
      <motion.div key={name} className="vc-handset" data-handset={i === 0 ? "iphone" : "galaxy"} role="group" aria-label={`${name} preview`}
        style={{ x: i === 0 ? leftTravel : rightTravel }}>
        <div className="vc-phone-frame">
          <i className="vc-phone-camera" aria-hidden="true" />
          <TrackingScreen reading={phoneReading} device={name} progress={progress} handset />
        </div>
      </motion.div>
    ))}
    <TraceLegend />
  </div>;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={`vc-reveal ${className}`} initial={reduced ? false : { opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .65, ease: easing }}>{children}</motion.div>;
}

function ReportImage({ time }: { time: number }) {
  const frozen = useMotionValue(time);
  return <TrackingScreen reading={demoReading} progress={frozen} imageTime={time} device="reading report" />;
}

function ReadingReport({ capturedTime, dismiss }: { capturedTime: number; dismiss: () => void }) {
  const [scope, setScope] = useState<"full" | "played">("full");
  const time = scope === "full" ? 1 : capturedTime;
  const { words, title } = demoReading;
  const visits = demoReading.visits.slice(0, fixationAt(demoReading, time) + 1);
  const longest = visits.reduce((a, b) => elapsedDwell(demoReading, a, time) >= elapsedDwell(demoReading, b, time) ? a : b);
  const dwell = elapsedDwell(demoReading, longest, time);
  const returnIndex = visits.reduce((last, visit, i) => visit.returning ? i : last, -1);
  const returns = visits.filter(visit => visit.returning).length;
  return (
    <div className="vc-report" role="group" aria-label={`Reading report for ${title}`}>
      <figure className="vc-report-figure">
        <figcaption>
          <span>Gaze path and heatmap</span>
          {capturedTime < 1 ? <select aria-label="Report time range" value={scope}
            onChange={event => setScope(event.target.value === "played" ? "played" : "full")}>
            <option value="full">Full recording</option><option value="played">Up to playhead</option>
          </select> : <small>Full recording</small>}
        </figcaption>
        <ReportImage key={time} time={time} />
      </figure>
      <div className="vc-report-notes">
        <section>
          <h3>Longest pause</h3>
          <p>{dwell < 10 ? <>Reading starts at “{bare(words[0])}”.</> : <>The reader paused longest on <strong>“{bare(words[longest.word])}”</strong> for {(dwell / 1000).toLocaleString("en-US", { maximumFractionDigits: 2 })} s.</>}</p>
        </section>
        <section>
          <h3><CornerUpLeft size={15} aria-hidden="true" />Rereading</h3>
          <p>{returnIndex < 0 ? "So far, the reader has moved forward through the passage." :
            <>The reader looked back {returns === 1 ? "once" : `${returns} times`}. The latest return was from <strong>“{bare(words[visits[returnIndex - 1].word])}”</strong> to <strong>“{bare(words[visits[returnIndex].word])}”</strong>.</>}</p>
        </section>
        <section>
          <h3>Reading comprehension</h3>
          <p className="vc-report-question">How does a bee show that the flowers are far away?</p>
          <blockquote><span>Sample student answer</span>“It waggles for longer.”</blockquote>
          <p>The student used a detail from the passage to explain how the dance shows distance.</p>
          <a className="vc-text-link vc-report-action" href="#education" onClick={event => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) dismiss();
          }}>
            Explore education products <ArrowDown size={15} aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
}

function ChapterCopy({ chapter }: { chapter: Chapter }) {
  return <>
    <p className="vc-kicker">{chapter.kicker}</p>
    <h3><span>{chapter.lead}</span> <em>{chapter.emphasis}</em></h3>
    <p className="vc-story-copy">{chapter.copy}</p>
    {chapter.device === "tablet" && <p className="vc-sdk-note">Developers can add eye tracking to apps and websites with the Eyedid SDK.</p>}
  </>;
}

// Keep links from the stacked layout usable on screens with a sticky presentation.
// The scroll track starts at the viewport top and ends when its bottom reaches the viewport bottom.
function ScrollTarget({ id, progress }: { id: string; progress: number }) {
  return <span id={id} aria-hidden="true" className="vc-scroll-target"
    style={{ top: `calc((100% - 100dvh) * ${progress})` }} />;
}

function goToTarget(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
}

function ChapterSteps({ current, stacked = false }: { current: number; stacked?: boolean }) {
  return (
    <nav className="vc-chapter-steps" aria-label="Eye tracking examples">
      {chapters.map((chapter, index) => {
        const selected = index === current ? "step" : undefined;
        const label = <><span>0{index + 1}</span> <span>{chapter.label}</span></>;
        const target = `example-${chapter.device}`;
        return stacked
          ? <a key={chapter.device} aria-current={selected} href={`#${target}`}>{label}</a>
          : <button type="button" key={chapter.device} aria-current={selected} onClick={() => goToTarget(target)}>{label}</button>;
      })}
    </nav>
  );
}

function StackedChapter({ chapter, index }: { chapter: Chapter; index: number }) {
  const snapshot = useMotionValue(chapter.snapshot);
  return (
    <div className="vc-stacked-chapter" id={`example-${chapter.device}`} tabIndex={-1}>
      <Reveal className="vc-story-layout">
        <div className="vc-chapter-copy" data-topic={chapter.device}>
          <ChapterSteps current={index} stacked />
          <ChapterCopy chapter={chapter} />
        </div>
        <div className="vc-story-device" data-device={chapter.device}>
          {chapter.device === "laptop" && <Laptop progress={snapshot} />}
          {chapter.device === "tablet" && <Tablet><AdComparison progress={snapshot} /></Tablet>}
          {chapter.device === "phones" && <PhonePair progress={snapshot} />}
        </div>
      </Reveal>
    </div>
  );
}

function ScrollReadingStory() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const chapter = useTransform(scrollYProgress, p => chapters.reduce((index, item, i) => p >= item.start ? i : index, 0));
  const [active, setActive] = useState(0);
  useMotionValueEvent(chapter, "change", setActive);
  const device = chapters[active].device;

  // Each crossfade is centered on the corresponding caption change.
  const tabletOpacity = useTransform(scrollYProgress, [0, .33, .39, 1], [1, 1, 0, 0]);
  const tabletScale = useTransform(scrollYProgress, [0, .10, .31, .39], [.94, 1, 1, .9]);
  const adProgress = useTransform(scrollYProgress, [0, .075, .14, .26], [0, .24, .24, 1]);
  const laptopOpacity = useTransform(scrollYProgress, [0, .33, .39, .645, .715, 1], [0, 0, 1, 1, 0, 0]);
  const laptopScale = useTransform(scrollYProgress, [.33, .44, .635, .715], [.90, 1, 1, .91]);
  const laptopTilt = useTransform(scrollYProgress, [.33, .44], [6, 0]);
  // Hold on the question long enough to see the fixation in either scroll direction.
  const readingProgress = useTransform(scrollYProgress, [.36, .46, .53, .64],
    [0, laptopReading.questionPause, laptopReading.questionPause, laptopReading.beforeReturn.start]);
  const phonesOpacity = useTransform(scrollYProgress, [0, .645, .715, 1], [0, 0, 1, 1]);
  const leftTravel = useTransform(scrollYProgress, [.645, .755], ["-45%", "0%"]);
  const rightTravel = useTransform(scrollYProgress, [.645, .755], ["45%", "0%"]);
  // Both handsets replay the same visits, measured against their own word wrapping.
  const phoneProgress = useTransform(scrollYProgress,
    [.645, .725, .78, .81, .855, .89, .98],
    [0, phoneReading.questionPause, phoneReading.beforeReturn.start, phoneReading.beforeReturn.start,
      phoneReading.returnPause, phoneReading.returnPause, 1]);

  return (
    <div ref={track} className="vc-scroll-track">
      {chapters.map(item => <ScrollTarget key={item.device} id={`example-${item.device}`} progress={item.jump} />)}
      <div className="vc-sticky-stage" data-chapter={device}>
        <div className="vc-shell vc-story-layout">
          <Reveal className="vc-story-heading">
            <ChapterSteps current={active} />
            <div className="vc-caption-stack">
              {chapters.map((item, i) => (
                <motion.div key={item.device} className="vc-chapter-copy" data-topic={item.device} aria-hidden={i !== active}
                  initial={false} animate={{ opacity: i === active ? 1 : 0, y: i === active ? 0 : i < active ? -16 : 16 }}
                  transition={i === active ? sceneTransition : { duration: 0 }}><ChapterCopy chapter={item} /></motion.div>
              ))}
            </div>
          </Reveal>
          <div className="vc-device-bay">
            <motion.div className="vc-story-device" data-device="tablet" aria-hidden={device !== "tablet"}
              style={{ opacity: tabletOpacity, scale: tabletScale }}>
              <Tablet><AdComparison progress={adProgress} /></Tablet>
            </motion.div>
            <motion.div className="vc-story-device" data-device="laptop" aria-hidden={device !== "laptop"}
              style={{ opacity: laptopOpacity, scale: laptopScale, rotateX: laptopTilt }}>
              <Laptop progress={readingProgress} />
            </motion.div>
            <motion.div className="vc-story-device" data-device="phones" aria-hidden={device !== "phones"} style={{ opacity: phonesOpacity }}>
              <PhonePair progress={phoneProgress} leftTravel={leftTravel} rightTravel={rightTravel} />
            </motion.div>
          </div>
        </div>
      </div>
      <div className="vc-scroll-distance" aria-hidden="true" />
    </div>
  );
}

function GazeDemoButton({ openDemo, primary = false }: { openDemo: OpenDemo; primary?: boolean }) {
  return (
    <button type="button" className={primary ? "vc-primary" : "vc-secondary"} aria-haspopup="dialog"
      aria-describedby={primary ? "gaze-demo-note" : undefined} onClick={event => openDemo(event.currentTarget, "gaze")}>
      <Play size={15} fill={primary ? "currentColor" : "none"} aria-hidden="true" />View gaze demo
    </button>
  );
}

function Story({ demoOpen, openDemo }: { demoOpen: boolean; openDemo: OpenDemo }) {
  const stacked = useMediaMatch(stackedStoryQuery);
  return (
    <section id="technology" className="vc-story" aria-labelledby="technology-title">
      <header className="vc-technology-intro">
        <div className="vc-shell vc-technology-overview">
          <div className="vc-technology-copy">
            <h2 id="technology-title">Eye Tracking Technology</h2>
            <p>Our software uses the device’s front camera to estimate where someone looks on the screen. The gaze path follows their eyes from one point to the next. The heatmap highlights the areas they look at longest.</p>
            <div className="vc-actions">
              <GazeDemoButton openDemo={openDemo} />
              <a className="vc-text-link" href="https://eyedid.ai/">Explore Eyedid <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div id="reading-preview" className="vc-showcase"><Tablet angled><Playback active={!demoOpen} startAt={2000 / demoReading.duration} /></Tablet></div>
        </div>
      </header>
      {stacked ? <div className="vc-shell vc-stacked-story">
        {chapters.map((chapter, index) => <StackedChapter key={chapter.device} chapter={chapter} index={index} />)}
      </div> : <ScrollReadingStory />}
    </section>
  );
}

function EducationPassage({ academy }: { academy: boolean }) {
  // Both excerpts use the same words and recorded fixations as the reading preview.
  const { words, paragraphStarts, questionVisit, returnVisit, beforeReturn } = demoReading;
  const start = academy ? 0 : paragraphStarts[1];
  const end = academy ? words.indexOf("dances.") + 1 : words.indexOf("are.") + 1;
  const markedWord = academy ? questionVisit.word : returnVisit.word;
  return <figure className="vc-edu-passage">
    <figcaption>{demoReading.title}</figcaption>
    <p>{words.slice(start, end).map((word, i) => <Fragment key={start + i}>
      {i > 0 && " "}{start + i === markedWord ? <mark>{word}</mark> : word}
    </Fragment>)}</p>
    <small>{academy ? "The reader paused on the highlighted word." : `The reader returned here after “${bare(words[beforeReturn.word])}”.`}</small>
  </figure>;
}

function EducationTablet({ product, reveal }: { product: EducationProduct; reveal: MotionValue<number> }) {
  const academy = product.key === "readai";
  const audience = product.edition;
  const productName = academy ? <strong>{product.short}</strong>
    : <Image className="vc-school-wordmark" src={schoolWordmark} alt={product.short} unoptimized />;
  const cover = useTransform(reveal, value => 1 - value);
  const entered = useTransform(reveal, value => value >= .5);
  const [open, setOpen] = useState(() => entered.get());
  useMotionValueEvent(entered, "change", setOpen);
  return <div className="vc-edu-preview" data-edition={product.key}>
    <Tablet model={educationTabletModel} portrait>
      <div className="vc-screen vc-edu-screen" role="group" aria-label={`${product.short} on ${educationTabletModel}`}>
        <motion.div className="vc-edu-app" aria-hidden={!open} style={{ opacity: reveal }}>
          <header className="vc-edu-toolbar">
            {productName}<span>{audience}</span>
          </header>
          <div className="vc-edu-dashboard">
            <p className="vc-edu-context">{academy ? "Individual reading record" : "Class reading assignment"} · Sample</p>
            <EducationPassage academy={academy} />
            <div className="vc-edu-response">
              <p>{academy ? "Student A’s answer" : "Student A’s summary"}</p>
              <blockquote>{academy ? "“Honeybees dance to tell other bees where flowers are.”" : "“The dance shows other bees which way to go and how far to fly.”"}</blockquote>
            </div>
            <div className="vc-edu-assignment">
              {academy ? <BookOpen aria-hidden="true" /> : <NotebookPen aria-hidden="true" />}
              <div><span>{academy ? "Next book · The Tale of Heungbu" : "Choose the main idea"}</span>
                <strong>{academy ? "Find the cause and effect" : "2 submitted · 1 reading"}</strong></div>
            </div>
          </div>
        </motion.div>
        <motion.div className="vc-edu-launch" aria-hidden={open} style={{ opacity: cover }}>
          {productName}
          <span>{academy ? "Individual reading instruction" : "Classroom literacy lessons"}</span>
        </motion.div>
      </div>
    </Tablet>
  </div>;
}

function EducationSection({ openDemo }: { openDemo: OpenDemo }) {
  const section = useRef<HTMLElement>(null);
  const pair = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  // At this width the shell fits the lesson notes and two tablets at least 20rem wide.
  const paired = useMediaMatch("(min-width: 75rem)");
  const staticLayout = useMediaMatch(stackedStoryQuery);
  const [needsMoreHeight, setNeedsMoreHeight] = useState(false);
  const stacked = staticLayout || needsMoreHeight;
  const reduced = useReducedMotion();
  useEffect(() => {
    if (staticLayout) return;
    const stage = section.current!.querySelector<HTMLElement>(".vc-education-stage")!;
    const heading = stage.querySelector<HTMLElement>(".vc-education-heading")!;
    const notes = stage.querySelector<HTMLElement>(".vc-education-notes")!;
    const articles = Array.from(notes.querySelectorAll("article"));
    const tablets = pair.current!;
    const measure = () => {
      // Measure one full product at a time, even when both are stacked in normal flow.
      const { paddingTop, paddingBottom } = getComputedStyle(stage);
      const available = document.documentElement.clientHeight - parseFloat(paddingTop) - parseFloat(paddingBottom);
      const intro = heading.offsetHeight + parseFloat(getComputedStyle(notes).marginTop);
      setNeedsMoreHeight(tablets.offsetHeight > available || articles.some(article => article.offsetHeight + intro > available));
    };
    const observer = new ResizeObserver(measure);
    for (const element of [heading, tablets, ...articles]) observer.observe(element);
    window.addEventListener("resize", measure);
    measure();
    return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
  }, [paired, staticLayout]);
  const { scrollYProgress: sectionProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const { scrollYProgress: pairProgress } = useScroll({ target: pair, offset: ["start 90%", "end 68%"] });
  const progress = useTransform(stacked && paired ? pairProgress : sectionProgress, value => value);
  const academyReveal = useTransform(progress, [0, .12, .27, 1], [0, 0, 1, 1]);
  const schoolReveal = useTransform(progress, [0, .55, .70, 1], [0, 0, 1, 1]);
  const visible = useMotionValue(1);
  const schoolStart = .53;
  const [school, setSchool] = useState(() => sectionProgress.get() >= schoolStart);
  function focusTab(index: number) {
    tabs.current?.querySelectorAll("button")[index].focus({ preventScroll: true });
  }
  useMotionValueEvent(sectionProgress, "change", value => {
    const next = value >= schoolStart;
    if (next === school) return;
    // Keep keyboard focus out of the panel that is about to become inert.
    if (section.current?.matches(":focus-within")) focusTab(next ? 1 : 0);
    setSchool(next);
  });
  function selectProduct(index: number) {
    const product = classroomProducts[index];
    focusTab(index);
    // Use the same value for keyboard selection and scrolling, even within a single frame.
    sectionProgress.set(educationStops[product.key]);
    goToTarget(`education-${product.key}`);
  }
  function renderTablet(product: EducationProduct) {
    const reveal = product.key === "readai" ? academyReveal : schoolReveal;
    return <EducationTablet key={product.key} product={product} reveal={reduced || (!paired && stacked) ? visible : reveal} />;
  }
  return <section ref={section} id="education" tabIndex={-1} className="vc-education" data-paired={paired} data-stacked={stacked} aria-labelledby="education-title">
    {!stacked && classroomProducts.map(product => (
      <ScrollTarget key={product.key} id={`education-${product.key}`} progress={educationStops[product.key]} />
    ))}
    <div className="vc-education-stage">
      <div className="vc-shell vc-education-layout">
        <header className="vc-education-heading">
          <h2 id="education-title">Reading instruction for academies and schools</h2>
          {stacked ? (
            <nav className="vc-product-jumps" aria-label="Education products">
              {classroomProducts.map(product => (
                <a className="vc-text-link" key={product.key} href={`#education-${product.key}`}>
                  {product.edition} <ArrowDown size={14} aria-hidden="true" />
                </a>
              ))}
            </nav>
          ) : (
            <div className="vc-mode-bar vc-product-tabs" ref={tabs} role="tablist" aria-label="Education products">
              {classroomProducts.map((product, index) => {
                const selected = (product.key === "school") === school;
                return <button key={product.key} type="button" role="tab" id={`tab-${product.key}`}
                  aria-label={`${product.short} · ${product.edition}`} aria-selected={selected} aria-controls={`panel-${product.key}`}
                  tabIndex={selected ? 0 : -1} onClick={() => selectProduct(index)}
                  onKeyDown={event => {
                    const last = classroomProducts.length - 1;
                    let next: number;
                    switch (event.key) {
                      case "ArrowRight": next = index === last ? 0 : index + 1; break;
                      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
                      case "Home": next = 0; break;
                      case "End": next = last; break;
                      default: return;
                    }
                    event.preventDefault();
                    selectProduct(next);
                  }}>
                  {product.short}
                </button>;
              })}
            </div>
          )}
        </header>
        <div className="vc-education-notes">
          {classroomProducts.map(product => {
            const showing = stacked || (product.key === "school") === school;
            return <motion.article key={product.key} id={`${stacked ? "education" : "panel"}-${product.key}`} data-edition={product.key} className="vc-education-product"
              role={stacked ? undefined : "tabpanel"} aria-labelledby={stacked ? undefined : `tab-${product.key}`} tabIndex={stacked ? -1 : undefined}
              aria-hidden={!showing} inert={!showing} initial={false} animate={{ opacity: showing ? 1 : 0, y: showing ? 0 : 8 }}
              transition={{ duration: showing && !stacked ? .24 : 0 }}>
              <div>
                <h3>{product.short}<small>{product.edition}</small></h3>
                <h4>{product.lesson}</h4>
                <p className="vc-application">{product.application}</p>
                <div className="vc-teacher-note"><p>Sample teacher feedback</p><blockquote>“{product.feedback}”</blockquote></div>
                <div className="vc-actions">
                  <button type="button" className="vc-secondary" aria-haspopup="dialog" aria-label={`Watch demo for ${product.short}`}
                    onClick={event => openDemo(event.currentTarget, product)}>
                    <Play size={14} aria-hidden="true" />Watch demo
                  </button>
                  <a className="vc-text-link" href={product.homepage}>
                    Visit {product.short} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
              {!paired && renderTablet(product)}
            </motion.article>;
          })}
        </div>
        <div ref={pair} className="vc-edu-pair" role="group" aria-label="Academy and school tablet previews">
          {paired && classroomProducts.map(renderTablet)}
        </div>
      </div>
    </div>
  </section>;
}

function ContactSection() {
  return (
    <section id="contact" className="vc-contact" aria-labelledby="contact-title">
      <div className="vc-shell">
        <div>
          <h2 id="contact-title">Work with VisualCamp</h2>
          <p>Ask our team about SDK licensing, school programs, or partnerships.</p>
        </div>
        <div className="vc-contact-links">
          <a className="vc-primary" href={`mailto:${hqEmail}`}>
            <Mail size={18} aria-hidden="true" />{hqEmail}
          </a>
          <Link className="vc-text-link" href="/contactus/">
            Find an office <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function DemoDialog({ dismiss, title, reporting, product, children }: {
  dismiss: () => void; title: string; reporting?: boolean; product?: EducationProduct; children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current!;
    const opener = document.activeElement;
    const overflow = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = overflow;
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog ref={dialog} className="vc-dialog" data-report={reporting || undefined} data-product={product?.key}
      aria-labelledby="experience-title" onCancel={event => { event.preventDefault(); dismiss(); }}
      onKeyDown={event => {
        // Leave the browser's native video controls in the tab order.
        if (product || event.key !== "Tab") return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("button:enabled, input:enabled, select:enabled, a[href]"))
          .filter(element => !element.closest("[hidden]"));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }}
      onClick={event => { if (event.target === event.currentTarget) dismiss(); }}>
      <header className="vc-dialog-header">
        <h2 id="experience-title">{title}</h2>
        <button className="vc-icon-button" aria-label="Close dialog" onClick={dismiss}><X size={20} /></button>
      </header>
      <div className="vc-dialog-body">{children}</div>
    </dialog>
  );
}

function ProductDemoDialog({ product, dismiss }: { product: EducationProduct; dismiss: () => void }) {
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();
  return (
    <DemoDialog title={product.short} product={product} dismiss={dismiss}>
      <p className="vc-dialog-copy" id="clip-description">{product.videoDescription}</p>
      {failed
        ? <p className="vc-video-error" role="status">The video couldn’t load. <a href={product.homepage}>Visit {product.short}</a></p>
        : <video src={product.video} aria-label={`${product.short} product demo`} aria-describedby="clip-description"
            controls playsInline muted autoPlay={!reduced} loop={!reduced} onError={() => setFailed(true)} />}
      <a className="vc-text-link" href={product.more}>{product.moreLabel} <ArrowUpRight size={16} aria-hidden="true" /></a>
    </DemoDialog>
  );
}

function ReadingDemoDialog({ dismiss }: { dismiss: () => void }) {
  const position = useMotionValue(0);
  const [layer, setLayer] = useState<"path" | "heat">("path");
  const [reportAt, setReportAt] = useState<number | null>(null);
  const reporting = reportAt !== null;
  const explanation = reporting
    ? "Compare the reader’s gaze with their answer to the question."
    : layer === "heat"
      ? "Darker orange marks show where the reader spent more time. Move the slider to explore the passage."
      : "The orange line follows the reader’s gaze. A dashed blue line shows where they looked back.";
  const showLayer = (next: "path" | "heat") => { setReportAt(null); setLayer(next); };
  return (
    <DemoDialog title={reporting ? "Reading report" : "Gaze recording"} reporting={reporting} dismiss={dismiss}>
      <p className="vc-dialog-copy">{explanation}</p>
      <div className="vc-mode-bar" role="group" aria-label="Recording view">
        <button aria-pressed={!reporting && layer === "path"} onClick={() => showLayer("path")}>Gaze path</button>
        <button aria-pressed={!reporting && layer === "heat"} onClick={() => showLayer("heat")}>Heatmap</button>
        <button aria-pressed={reporting} onClick={() => setReportAt(position.get())}>Reading report</button>
      </div>
      <div className="vc-expanded" hidden={reporting}><Tablet><Playback layer={layer} active={!reporting} position={position} /></Tablet></div>
      {reportAt !== null && <ReadingReport capturedTime={reportAt} dismiss={dismiss} />}
    </DemoDialog>
  );
}

export default function Page() {
  const [demo, setDemo] = useState<Demo | null>(null);
  const demoOpen = demo !== null;
  const smoothWheel = useMediaMatch(smoothWheelQuery);

  // The same fragment can point to a scroll position or a standalone item.
  // Restore it after hydration and when rotation changes the focused item's layout.
  useEffect(() => {
    let frame = 0;
    let width = window.innerWidth;
    const align = () => {
      const { hash } = window.location;
      if (!hash.startsWith("#example-") && !hash.startsWith("#education-")) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => goToTarget(hash.slice(1)));
    };
    const onResize = () => {
      // A mobile browser toolbar can resize the viewport during ordinary scrolling.
      if (width === window.innerWidth) return;
      width = window.innerWidth;
      if (document.activeElement?.id === window.location.hash.slice(1)) align();
    };
    align();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!smoothWheel || demoOpen) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: progress => Math.min(1, 1.001 - 2 ** (-10 * progress)),
      smoothWheel: true,
      syncTouch: false,
    });

    // End wheel inertia before a link, key, or history action scrolls natively.
    const cancelInertia = () => {
      if (lenis.isScrolling === "smooth") lenis.reset();
    };
    const listeners = new AbortController();
    const options = { capture: true, signal: listeners.signal };
    window.addEventListener("click", cancelInertia, options);
    window.addEventListener("keydown", cancelInertia, options);
    window.addEventListener("popstate", cancelInertia, options);

    return () => {
      listeners.abort();
      lenis.destroy();
    };
  }, [demoOpen, smoothWheel]);

  const openDemo: OpenDemo = (trigger, next) => {
    trigger.focus({ preventScroll: true });
    setDemo(next);
  };
  const dismissDemo = () => setDemo(null);
  return (
    <div id="top" className="vc min-h-screen">
      <div className="vc-opening" aria-hidden="true">
        <div className="vc-opening-lockup">
          <Image className="vc-opening-symbol" src={visualCampLogo} alt="" loading="eager" unoptimized />
          <Image className="vc-opening-wordmark" src={visualCampLogo} alt="" loading="eager" unoptimized />
        </div>
      </div>
      <SiteHeader page="home" />
      <main id="main">
        <section id="intro" className="vc-hero" aria-labelledby="hero-title">
          <Image className="vc-hero-image" src={tabletReaderImage} alt="A reader using an iPad Pro 11-inch at a desk." loading="eager" fetchPriority="high" unoptimized />
          <div className="vc-shell vc-hero-copy">
            <h1 id="hero-title">Eye tracking for <em>everyday devices.</em></h1>
            <p className="vc-intro">VisualCamp uses the camera on a phone, tablet, or laptop to follow where people look.</p>
            <div className="vc-actions">
              <GazeDemoButton openDemo={openDemo} primary />
              <a className="vc-text-link" href="#technology">See how it works <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            <p className="vc-demo-note" id="gaze-demo-note">
              <CameraOff size={15} aria-hidden="true" /> Simulated demo · No camera needed
            </p>
          </div>
        </section>
        <Story demoOpen={demoOpen} openDemo={openDemo} />
        <EducationSection openDemo={openDemo} />
        <CompanyProfile />
        <ContactSection />
      </main>
      <SiteFooter onHomePage>
        <Platforms />
      </SiteFooter>
      {demo === "gaze" && <ReadingDemoDialog dismiss={dismissDemo} />}
      {demo && demo !== "gaze" && <ProductDemoDialog product={demo} dismiss={dismissDemo} />}
    </div>
  );
}
