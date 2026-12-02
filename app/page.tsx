"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import {
  motion, useInView, useMotionValue, useMotionValueEvent, useScroll, useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight, ArrowUp, ArrowUpRight, BookOpen, CornerUpLeft, Globe, Menu,
  NotebookPen, Pause, Play, SkipBack, X,
} from "lucide-react";

type Layer = "path" | "heat" | "story";
const eyedidSdkUrl = "https://sdk.eyedid.ai/";
const platforms = ["iOS", "Android", "Web", "Unity", "Windows", "macOS"] as const;
const navigation = [["기술 소개", "#technology"], ["교육 제품", "#education"], ["전체 제품 비교", "#compare"]] as const;
const companyIntro = "스마트폰 전면 카메라나 노트북 웹캠으로 사용자가 화면 어디를 바라보는지 추정합니다. 태블릿 예시에서 독자가 어느 단어에 머물고 어디로 되돌아갔는지 살펴보세요.";

const products = [
  {
    "key": "eyedid",
    "short": "Eyedid",
    "homepage": "https://eyedid.ai/",
    "audience": "기업 디자인·광고팀",
    "situation": "두 광고 시안 중 캠페인 목적에 맞는 안을 고를 때",
    "result": "상품명·가격을 본 순서와 오래 머문 영역"
  },
  {
    "key": "readai",
    "short": "리드AI",
    "homepage": "https://readai.kr/",
    "edition": "학원용",
    "lesson": "한 학생의 다음 책을 고릅니다.",
    "application": "학생이 눈길을 멈춘 질문과 글에서 찾은 답을 함께 봅니다. 선생님은 RoCAT 문해력 평가를 보며 다음 책과 훈련을 고른 이유를 학부모에게 설명할 수 있습니다.",
    "feedback": "질문을 읽고 ‘밀’이라는 답을 글에서 직접 찾았네요. 다음에는 밀을 많이 먹는 이유도 찾아볼까요?",
    "audience": "학원장·학원 선생님",
    "situation": "학생별 도서와 훈련을 정하고 학부모에게 이유를 설명할 때",
    "result": "읽기 유창성·어휘력·독해력·메타인지 평가 보고서"
  },
  {
    "key": "school",
    "short": "리드포스쿨",
    "homepage": "https://www.readfor.school/ko",
    "edition": "학교용",
    "lesson": "한 반의 다음 수업을 준비합니다.",
    "application": "학생들이 다시 본 구절과 핵심 문장으로 고른 답을 함께 살핍니다. 교사는 학급의 응답을 비교해 다음 시간에 요지와 사례를 구분하는 연습을 준비할 수 있습니다.",
    "feedback": "밀을 많이 먹는 이유를 밀이 자라는 땅의 조건과 연결해서 설명했어요.",
    "audience": "학교 교사",
    "situation": "한 반의 과제를 운영하고 다음 수업을 준비할 때",
    "result": "학급 진도, 학생별 응답·요약·핵심 문장 선택"
  }
] as const;

// Passage from the supplied READ for School preview: https://www.readfor.school/ko
const passage = [
  "세계 사람들은 어떤 재료로 만든 음식을 가장 많이 먹을까요? 바로 밀이에요. 밀은 쌀, 옥수수와 함께 세계 3대 곡물이에요.",
  "밀은 비가 적게 내리고",
  "풀이 자랄 수 있는 대부분의 땅에서 밀은 쉽게 생산됩니다. 그래서 밀로 만든 음식을 매일 먹는 사람들이 많습니다.",
].map(paragraph => paragraph.split(" "));
const words = passage.flat();
const paragraphStarts = passage.map((_, i) => passage.slice(0, i).flat().length);

function createReadingExample() {
  // Simulated fixations. Each pair is a word offset inside its paragraph and a dwell time in ms.
  const groups: { paragraph: number; stops: [number, number][] }[] = [
    { paragraph: 0, stops: [[0, 340], [1, 450], [3, 390], [5, 580], [7, 320], [8, 1120], [10, 610], [13, 390], [16, 420], [13, 530], [17, 670]] },
    { paragraph: 1, stops: [[0, 360], [1, 460], [3, 570]] },
    { paragraph: 2, stops: [[0, 490], [1, 320], [4, 480], [5, 500]] },
    { paragraph: 1, stops: [[1, 840], [3, 500]] }, // Back from “땅에서” to “비가”.
    { paragraph: 2, stops: [[0, 460], [4, 550], [5, 400], [7, 330], [8, 680], [9, 340], [11, 420], [12, 470], [14, 350], [15, 550], [16, 710]] },
  ];
  let elapsed = 0;
  let previousWord = -1;
  const visits = groups.flatMap(group => group.stops.map(([offset, dwell]) => {
    const word = paragraphStarts[group.paragraph] + offset;
    const returning = word < previousWord;
    const start = elapsed;
    const depart = start + dwell;
    elapsed = depart + 75; // Brief movement between fixations.
    previousWord = word;
    return { word, dwell, returning, start, depart };
  }));
  const duration = visits[visits.length - 1].depart;
  return { duration, visits: visits.map(v => ({ ...v, start: v.start / duration, depart: v.depart / duration })) };
}
const reading = createReadingExample();
const visitsByWord = words.map((_, i) => reading.visits.filter(visit => visit.word === i));
const questionVisit = visitsByWord[words.indexOf("먹을까요?")][0];
const questionPause = (questionVisit.start + questionVisit.depart) / 2;
const readingTimes = reading.visits.flatMap(v => [v.start, v.depart]);
function fixationAt(time: number) {
  const next = reading.visits.findIndex(visit => visit.start > time);
  return next === -1 ? reading.visits.length - 1 : Math.max(0, next - 1);
}
const easing = [0.22, 1, 0.36, 1] as const;

const beforeReturn = visitsByWord[words.indexOf("땅에서")][0];
const returnVisit = visitsByWord[words.indexOf("비가")][1];
const returnVisitIndex = reading.visits.indexOf(returnVisit);
const returnPause = (returnVisit.start + returnVisit.depart) / 2;
const chapters = [
  { device: "tablet", start: 0, kicker: "Eyedid(아이디드)", lead: "상품명과 가격,", emphasis: "무엇을 먼저 볼까요?",
    copy: "디자인팀은 Eyedid로 두 광고 시안을 비교합니다. 시선 경로를 보면 무엇을 먼저 봤는지, 히트맵의 진한 색을 보면 어디에 오래 머물렀는지 알 수 있습니다.", snapshot: 1 },
  { device: "laptop", start: .36, kicker: "시선추적 기술", lead: "카메라 한 대로", emphasis: "시선을 따라갑니다.",
    copy: "웹캠에 비친 눈의 움직임으로 화면 어디를 바라보는지 추정합니다. 지문 위의 주황색 선은 읽은 순서를, 원의 크기는 단어에 머문 시간을 보여줍니다.", snapshot: questionPause },
  { device: "phones", start: .68, kicker: "모바일 읽기 분석", lead: "어느 구절을", emphasis: "다시 읽었을까요?",
    copy: "‘땅에서’까지 읽던 눈길이 ‘비가’로 돌아옵니다. 파란 점선으로 다시 읽은 곳을 찾고, 문항에 쓴 답과 함께 읽기 과정을 되짚어 보세요.", snapshot: returnPause },
] as const;
type Chapter = (typeof chapters)[number];
const sceneTransition = { duration: .3, ease: easing };
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const stackedStoryQuery = reducedMotionQuery + ", (max-height: 560px), (max-width: 639px) and (max-height: 650px)";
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

function Brand() {
  return <a href="#top" className="vc-brand" aria-label="VisualCamp 홈"><span aria-hidden="true" /></a>;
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
    <section id="platforms" aria-labelledby="platforms-title" className="vc-platforms">
      <div className="vc-shell vc-platform-row">
        <h2 id="platforms-title">SDK 지원 플랫폼</h2>
        <div className="vc-platform-window" id="platform-list">
          <div className="vc-platform-track" style={{ animationPlayState: paused ? "paused" : "running" }}>
            {[0, 1].map(copy => <ul key={copy} className="vc-platform-cycle" aria-hidden={copy === 1 || undefined}>
              {platforms.map(name => <li key={name}><PlatformMark name={name} /><span>{name}</span></li>)}
            </ul>)}
          </div>
        </div>
        <button type="button" className="vc-platform-control" aria-controls="platform-list" onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          <span><span className="sr-only">플랫폼 목록 </span>{paused ? "재생" : "일시정지"}</span>
        </button>
      </div>
    </section>
  );
}

type WordBox = { left: number; top: number; width: number; height: number };

function elapsedDwell(visit: (typeof reading.visits)[number], time: number) {
  return Math.max(0, Math.min(time, visit.depart) - visit.start) * reading.duration;
}

function wordWarmth(index: number, time: number) {
  const dwell = visitsByWord[index].reduce((sum, visit) => sum + elapsedDwell(visit, time), 0);
  return Math.min(.85, dwell / 1250);
}

function WordHeat({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const warmth = useTransform(progress, time => wordWarmth(index, time));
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

function Scanpath({ boxes, progress, current, focusReturn = false }: {
  boxes: WordBox[]; progress: MotionValue<number>; current: number; focusReturn?: boolean;
}) {
  const points = useMemo(() => reading.visits.map((visit, i) => {
    const box = boxes[visit.word];
    // Small, repeatable offsets keep separate visits to the same word distinguishable after reflow.
    return {
      x: box.left + box.width * (.37 + (i % 5) * .065),
      y: box.top + box.height * (.36 + ((i * 3) % 5) * .075),
      radius: box.height * .235 * Math.sqrt(visit.dwell / 360),
      direction: visit.returning ? "backward" : "forward",
    };
  }), [boxes]);
  const coordinates = useMemo(() => ({
    x: points.flatMap(p => [p.x, p.x]), y: points.flatMap(p => [p.y, p.y]),
  }), [points]);
  const x = useTransform(progress, readingTimes, coordinates.x);
  const y = useTransform(progress, readingTimes, coordinates.y);
  const radius = useTransform(progress, time => {
    const i = fixationAt(time), visit = reading.visits[i];
    const dwell = Math.min(1, Math.max(0, (time - visit.start) / (visit.depart - visit.start)));
    return points[i].radius * Math.sqrt(.12 + .88 * dwell);
  });
  const ink = useTransform(progress, time => {
    const i = fixationAt(time), visit = reading.visits[i];
    const target = time > visit.depart ? reading.visits[i + 1] ?? visit : visit;
    return target.returning ? "var(--vc-backward)" : "var(--vc-forward)";
  });
  const head = points[current], next = points[current + 1];
  return (
    <>
      <g className="vc-trace-lines">
        {points.slice(1, current + 1).map((point, i) => (
          <line key={i} data-direction={point.direction} data-highlighted-return={i + 1 === returnVisitIndex || undefined}
            x1={points[i].x} y1={points[i].y} x2={point.x} y2={point.y} />
        ))}
        {next && <motion.line className="vc-travel" data-direction={next.direction}
          x1={head.x} y1={head.y} x2={x} y2={y} />}
      </g>
      <g className="vc-fixations">
        {points.slice(0, current).map((point, i) => (
          <circle key={i} data-fixation={i} data-direction={point.direction} data-highlighted-return={i === returnVisitIndex || undefined}
            cx={point.x} cy={point.y} r={point.radius} />
        ))}
        <motion.circle data-fixation={current} data-direction={head.direction} cx={head.x} cy={head.y} r={radius} />
      </g>
      <motion.circle className="vc-trace-head" cx={x} cy={y} r={Math.max(2, boxes[0].height * .095)} style={{ fill: ink }} />
      {focusReturn && <ReturnHighlight from={boxes[beforeReturn.word]} to={boxes[returnVisit.word]} />}
    </>
  );
}

function TraceLegend({ layer = "path" }: { layer?: Layer | "report" }) {
  return <div className="vc-trace-legend">
    {(layer === "heat" || layer === "report") && <span><i className="vc-heat-swatch" />진할수록 오래 머문 어절</span>}
    {layer !== "heat" && <>
      <span><i className="vc-line-key" />앞으로 읽기</span>
      <span><i className="vc-line-key vc-back-key" />되돌아읽기</span>
      <span className="vc-size-key">큰 원일수록 오래 머묾</span>
    </>}
  </div>;
}

function TrackingScreen({ progress, layer = "path", control, device = "태블릿", handset = false, followWord = handset, imageTime, focusReturn = false }: {
  progress: MotionValue<number>; layer?: Layer; control?: ReactNode; device?: string; handset?: boolean; followWord?: boolean; imageTime?: number;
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
  const step = useTransform(progress, fixationAt);
  const [current, setCurrent] = useState(() => step.get());
  useMotionValueEvent(step, "change", setCurrent);
  const currentWord = reading.visits[current].word;
  const measured = boxes.length === words.length;
  const imageReady = imageTime !== undefined && measured;
  useEffect(() => {
    const viewport = readingWindow.current;
    const word = boxes[currentWord];
    if (!followWord || !viewport || !word) return;
    viewport.scrollTop = Math.max(0, word.top + (word.height - viewport.clientHeight) / 2);
  }, [boxes, currentWord, followWord]);
  return (
    <div className="vc-screen" role="group" aria-label={`밀 — 세계인의 주식, ${device} 시선추적 활용 예시`}>
      <div className="vc-reader">
        <div className="vc-reader-top">
          <div><span className="vc-reading-label">읽기 지문</span><p className="vc-reading-title">밀 — 세계인의 주식</p></div>
          <span className="vc-reading-example">활용 예시</span>
        </div>
        <div className="vc-reader-page">
          {!handset && <TraceLegend layer={imageTime === undefined ? layer : "report"} />}
          <div className="vc-reading-window" ref={readingWindow}><div className="vc-reading-text" ref={textBlock}
            data-image-ready={imageReady || undefined} data-return-focus={focusReturn || undefined}>
            {passage.map((line, paragraph) => <p key={paragraph}>
              {line.map((text, i) => {
                const word = paragraphStarts[paragraph] + i;
                return (
                  <Fragment key={word}>
                    <span className="vc-phrase" data-word={word} data-current={(!focusReturn && word === currentWord) || undefined}
                      data-return-destination={(focusReturn && word === returnVisit.word) || undefined}>
                      {imageTime === undefined && layer !== "path" && <WordHeat index={word} progress={progress} />}
                      {text}
                    </span>{i < line.length - 1 ? " " : ""}
                  </Fragment>
                );
              })}
            </p>)}
            {imageReady && <svg className="vc-record-image" role="img" aria-label="밀 — 세계인의 주식, 읽기 히트맵과 읽기 경로">
              <defs><radialGradient id="vc-report-warmth"><stop stopColor="#e98c3c" /><stop offset=".62" stopColor="#ffc483" /><stop offset="1" stopColor="#ffc483" stopOpacity="0" /></radialGradient></defs>
              {boxes.map((box, i) => <ellipse key={i} data-heat-word={i} cx={box.left + box.width / 2} cy={box.top + box.height / 2}
                rx={box.width * .55} ry={box.height * .43} fill="url(#vc-report-warmth)" opacity={wordWarmth(i, imageTime) * .7} />)}
              <Scanpath boxes={boxes} progress={progress} current={current} />
              {boxes.map((box, i) => <text key={i} x={box.left} y={box.top + box.height / 2} dominantBaseline="central">{words[i]}</text>)}
            </svg>}
            {imageTime === undefined && layer !== "heat" && measured && <svg className="vc-scanpath" aria-hidden="true" focusable="false">
              <Scanpath boxes={boxes} progress={progress} current={current} focusReturn={focusReturn} />
            </svg>}
          </div></div>
        </div>
        {control && <div className="vc-reader-bottom">{control}</div>}
      </div>
    </div>
  );
}

function PlaybackControls({ progress, playing, toggle, seek }: {
  progress: MotionValue<number>; playing: boolean; toggle: () => void; seek: (time: number) => void;
}) {
  const percent = useTransform(progress, p => p >= 1 ? 100 : Math.min(99, Math.round(p * 100)));
  const [position, setPosition] = useState(() => percent.get());
  useMotionValueEvent(percent, "change", setPosition);
  return (
    <div className="vc-player" role="group" aria-label="예시 경로 재생">
      <div className="vc-player-buttons">
        <button type="button" aria-label="처음으로 되감기" onClick={() => seek(0)}><SkipBack size={15} /></button>
        <button type="button" className="vc-playback" onClick={toggle} aria-label={playing ? "예시 재생 일시정지" : "예시 재생 시작"}>
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
        </button>
      </div>
      <input className="vc-scrubber" type="range" min={0} max={100} step={1} value={position}
        aria-label="예시 경로 재생 위치" aria-valuetext={`${position}%`}
        style={{ "--played": `${position}%` } as CSSProperties}
        onChange={event => { const value = event.currentTarget.valueAsNumber; setPosition(value); seek(value / 100); }} />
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
        const next = Math.min(1, progress.get() + Math.min(time - previous, 80) / reading.duration);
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
    <div ref={frame}>
      <TrackingScreen progress={progress} layer={layer} focusReturn={finished && layer === "path"} control={
        <PlaybackControls progress={progress} playing={playing}
          seek={time => { setOverride(false); progress.set(time); }}
          toggle={() => { if (!playing && progress.get() >= 1) progress.set(0); setOverride(!playing); }} />
      } />
    </div>
  );
}

function Tablet({ children, angled = false }: { children: ReactNode; angled?: boolean }) {
  return (
    <div className={angled ? "vc-tablet vc-tablet-angled" : "vc-tablet"}>
      <i className="vc-camera" aria-hidden="true" />{children}
    </div>
  );
}

function Laptop({ progress }: { progress: MotionValue<number> }) {
  return <div className="vc-laptop">
    <div className="vc-laptop-lid">
      <i className="vc-camera" aria-hidden="true" />
      <TrackingScreen progress={progress} device="노트북" layer="story" followWord />
    </div>
    <div className="vc-laptop-base" aria-hidden="true">
      <i className="vc-laptop-keys" /><i className="vc-laptop-pad" />
    </div>
  </div>;
}

function AdComparison({ progress }: { progress: MotionValue<number> }) {
  const first = useTransform(progress, [0, .2, 1], [0, 1, 1]);
  const route = useTransform(progress, [.25, .65], [0, 1]);
  const second = useTransform(progress, [.56, .74], [0, 1]);
  return <div className="vc-screen vc-ad-screen" role="group" aria-label="Eyedid 광고 시안 비교 활용 예시">
    <div className="vc-ad-page">
      <header className="vc-ad-header">
        <div><p className="vc-reading-label">Eyedid</p><p className="vc-reading-title">광고 시안 비교</p></div>
        <span className="vc-reading-example">활용 예시</span>
      </header>
      <div className="vc-ad-grid">
        {(["A", "B"] as const).map(version => {
          const priceFirst = version === "A";
          return <figure key={version} className="vc-ad-version" aria-label={`광고 시안 ${version}`}>
            <div className="vc-ad-poster">
              <div className="vc-ad-photo" role="img" aria-label="통밀빵 한 덩이와 잘라 놓은 두 조각">
                <span aria-hidden="true">{version}안</span>
              </div>
              <div className="vc-ad-type">
                <strong><span><motion.i aria-hidden="true" style={{ opacity: first }} />{priceFirst ? "6,800원" : "하루 통밀빵"}</span></strong>
                <small><span><motion.i aria-hidden="true" style={{ opacity: second }} />{priceFirst ? "하루 통밀빵" : "6,800원"}</span></small>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <motion.path d="M 28 28 L 19 75" fill="none" vectorEffect="non-scaling-stroke" style={{ pathLength: route }} />
                </svg>
                <motion.b aria-hidden="true" className="vc-ad-ring" style={{ opacity: first }} />
                <motion.b aria-hidden="true" className="vc-ad-ring vc-ad-ring-last" style={{ opacity: second }} />
              </div>
            </div>
            <figcaption>
              {priceFirst ? "가격" : "상품명"} <ArrowRight size={14} aria-label="다음" /> {priceFirst ? "상품명" : "가격"}
            </figcaption>
          </figure>;
        })}
      </div>
      <p className="vc-ad-decision">상품명을 알리는 캠페인에는 이름을 먼저 본 <strong>B안</strong>을 고릅니다.</p>
    </div>
  </div>;
}

function PhonePair({ progress, leftTravel, rightTravel }: {
  progress: MotionValue<number>; leftTravel?: MotionValue<string>; rightTravel?: MotionValue<string>;
}) {
  return <div className="vc-phone-pair">
    {(["iPhone 18 Pro Max", "갤럭시"] as const).map((name, i) => (
      <motion.div key={name} className="vc-handset" data-handset={i === 0 ? "iphone" : "galaxy"}
        style={{ x: i === 0 ? leftTravel : rightTravel }}>
        <div className="vc-phone-frame">
          <i className="vc-phone-camera" aria-hidden="true" />
          <TrackingScreen device={name} progress={progress} handset />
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
  return <TrackingScreen progress={frozen} imageTime={time} device="읽기 리포트" />;
}

function ReadingReport({ capturedTime }: { capturedTime: number }) {
  const [scope, setScope] = useState<"full" | "played">("full");
  const time = scope === "full" ? 1 : capturedTime;
  const visits = reading.visits.slice(0, fixationAt(time) + 1);
  const longest = visits.reduce((a, b) => elapsedDwell(a, time) >= elapsedDwell(b, time) ? a : b);
  const dwell = elapsedDwell(longest, time);
  const returnIndex = visits.reduce((last, visit, i) => visit.returning ? i : last, -1);
  return (
    <div className="vc-report" role="group" aria-label="밀 — 세계인의 주식 읽기 리포트">
      <figure className="vc-report-figure">
        <figcaption>
          <span>읽기 경로와 히트맵</span>
          {capturedTime < 1 ? <select aria-label="이미지와 설명의 기록 범위" value={scope}
            onChange={event => setScope(event.target.value === "played" ? "played" : "full")}>
            <option value="full">전체 기록</option><option value="played">재생 위치까지</option>
          </select> : <small>전체 기록</small>}
        </figcaption>
        <ReportImage key={time} time={time} />
      </figure>
      <div className="vc-report-notes">
        <section>
          <h3>시선이 머문 곳</h3>
          <p>{dwell < 10 ? "‘세계’에서 읽기가 시작됩니다." : <>한 번에 가장 오래 본 어절은 <strong>‘{words[longest.word]}’</strong>입니다. 이곳에 약 {(dwell / 1000).toLocaleString("ko-KR", { maximumFractionDigits: 2 })}초 동안 시선이 머물렀습니다.</>}</p>
        </section>
        <section>
          <h3><CornerUpLeft size={15} aria-hidden="true" />되돌아읽기</h3>
          <p>{returnIndex < 0 ? "이 구간의 눈길은 지문의 순서대로 이어집니다." :
            <>앞서 읽은 어절로 {visits.filter(visit => visit.returning).length}번 돌아왔습니다. 마지막에는 <strong>‘{words[visits[returnIndex - 1].word]}’</strong>를 읽다가 <strong>‘{words[visits[returnIndex].word]}’</strong>를 다시 보았습니다.</>}</p>
        </section>
        <section>
          <h3>응답에서 확인한 내용</h3>
          <p className="vc-report-question">밀은 어떤 땅에서 자랄 수 있나요?</p>
          <blockquote><span>학생 응답 예시</span>“풀이 자랄 수 있는 대부분의 땅에서 자라요.”</blockquote>
          <p>학생은 답에서 밀이 자라는 땅의 조건을 짚었습니다.</p>
        </section>
      </div>
    </div>
  );
}

function ChapterCopy({ chapter }: { chapter: Chapter }) {
  return <>
    <p className="vc-kicker">{chapter.kicker}</p>
    <h2><span>{chapter.lead}</span> <em>{chapter.emphasis}</em></h2>
    <p className="vc-story-copy">{chapter.copy}</p>
    {chapter.device === "tablet" && <p className="vc-sdk-note">개발팀은 Eyedid SDK(소프트웨어 개발 도구 모음)로 앱이나 웹에 시선추적을 넣을 수 있습니다.</p>}
  </>;
}

function StackedChapter({ chapter }: { chapter: Chapter }) {
  const snapshot = useMotionValue(chapter.snapshot);
  return (
    <Reveal className="vc-story-layout vc-stacked-chapter">
      <div className="vc-chapter-copy" data-topic={chapter.device}>
        <ChapterCopy chapter={chapter} />
      </div>
      <div className="vc-story-device" data-device={chapter.device}>
        {chapter.device === "laptop" && <Laptop progress={snapshot} />}
        {chapter.device === "tablet" && <Tablet><AdComparison progress={snapshot} /></Tablet>}
        {chapter.device === "phones" && <PhonePair progress={snapshot} />}
      </div>
    </Reveal>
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
  const readingProgress = useTransform(scrollYProgress, [.36, .46, .53, .64], [0, questionPause, questionPause, beforeReturn.start]);
  const phonesOpacity = useTransform(scrollYProgress, [0, .645, .715, 1], [0, 0, 1, 1]);
  const leftTravel = useTransform(scrollYProgress, [.645, .755], ["-45%", "0%"]);
  const rightTravel = useTransform(scrollYProgress, [.645, .755], ["45%", "0%"]);
  // Both handsets replay the same visits, measured against their own word wrapping.
  const phoneProgress = useTransform(scrollYProgress,
    [.645, .725, .78, .81, .855, .89, .98],
    [0, questionPause, beforeReturn.start, beforeReturn.start, returnPause, returnPause, 1]);

  return (
    <div ref={track} className="vc-scroll-track">
      <div className="vc-sticky-stage" data-chapter={device}>
        <div className="vc-shell vc-story-layout">
          <Reveal className="vc-story-heading">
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

function Story() {
  const stacked = useMediaMatch(stackedStoryQuery);
  return (
    <section id="technology" className="vc-story" aria-label="시선추적 기술과 Eyedid 활용 예시">
      {stacked ? <div className="vc-shell vc-stacked-story">
        {chapters.map(chapter => <StackedChapter key={chapter.device} chapter={chapter} />)}
      </div> : <ScrollReadingStory />}
    </section>
  );
}

const classroomProducts = products.filter(product => product.key === "readai" || product.key === "school");
type EducationProduct = (typeof classroomProducts)[number];

function EducationPassage({ academy }: { academy: boolean }) {
  // Both excerpts use the same words and recorded fixations as the reading preview.
  const start = academy ? 0 : paragraphStarts[1];
  const end = academy ? words.indexOf("밀이에요.") + 1 : words.indexOf("생산됩니다.") + 1;
  const markedWord = academy ? questionVisit.word : returnVisit.word;
  return <figure className="vc-edu-passage">
    <figcaption>밀 — 세계인의 주식</figcaption>
    <p>{words.slice(start, end).map((word, i) => <Fragment key={start + i}>
      {i > 0 && " "}{start + i === markedWord ? <mark>{word}</mark> : word}
    </Fragment>)}</p>
    <small>{academy ? "시선이 머문 어절" : "‘땅에서’ 뒤에 다시 본 어절"}</small>
  </figure>;
}

function EducationTablet({ product, reveal }: { product: EducationProduct; reveal: MotionValue<number> }) {
  const academy = product.key === "readai";
  const audience = product.edition;
  const cover = useTransform(reveal, value => 1 - value);
  const entered = useTransform(reveal, value => value >= .5);
  const [open, setOpen] = useState(() => entered.get());
  useMotionValueEvent(entered, "change", setOpen);
  return <div className="vc-edu-preview" data-edition={product.key}>
    <Tablet>
      <div className="vc-screen vc-edu-screen" role="group" aria-label={audience + " " + product.short + " 태블릿"}>
        <motion.div className="vc-edu-app" aria-hidden={!open} style={{ opacity: reveal }}>
          <header className="vc-edu-toolbar">
            <strong><i className="vc-app-mark" aria-hidden="true" />{product.short}</strong><span>{audience}</span>
          </header>
          <div className="vc-edu-dashboard">
            <p className="vc-edu-context">{academy ? "개인 읽기 기록" : "1반의 읽기 과제"} · 활용 예시</p>
            <EducationPassage academy={academy} />
            <div className="vc-edu-response">
              <p>{academy ? "학생 A가 찾은 답" : "학생 A가 쓴 요약"}</p>
              <blockquote>{academy ? "“세계 사람들이 많이 먹는 곡물은 밀이에요.”" : "“여러 곳에서 키울 수 있어 밀을 많이 먹어요.”"}</blockquote>
            </div>
            <div className="vc-edu-assignment">
              {academy ? <BookOpen aria-hidden="true" /> : <NotebookPen aria-hidden="true" />}
              <div><span>{academy ? "다음 책 · 흥부전" : "핵심 문장 고르기"}</span>
                <strong>{academy ? "원인과 결과 찾기" : "2명 제출 · 1명 읽는 중"}</strong></div>
            </div>
          </div>
        </motion.div>
        <motion.div className="vc-edu-launch" aria-hidden={open} style={{ opacity: cover }}>
          <i className="vc-app-mark" aria-hidden="true" />
          <strong>{product.short}</strong>
          <span>{academy ? "학원용 · 개인 독서 지도" : "학교용 · 학급 문해력 수업"}</span>
        </motion.div>
      </div>
    </Tablet>
    <a className="vc-edu-home" href={product.homepage}>
      {product.short} 홈페이지 열기 <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  </div>;
}

function EducationSection() {
  const section = useRef<HTMLElement>(null);
  const pair = useRef<HTMLDivElement>(null);
  // At this width the shell fits the lesson notes and two tablets at least 20rem wide.
  const paired = useMediaMatch("(min-width: 75rem)");
  const staticLayout = useMediaMatch(stackedStoryQuery);
  const [needsMoreHeight, setNeedsMoreHeight] = useState(false);
  const stacked = staticLayout || (!paired && needsMoreHeight);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (paired || staticLayout) return;
    const stage = section.current!.querySelector<HTMLElement>(".vc-education-stage")!;
    const heading = stage.querySelector<HTMLElement>(".vc-education-heading")!;
    const notes = stage.querySelector<HTMLElement>(".vc-education-notes")!;
    const articles = Array.from(notes.querySelectorAll("article"));
    const measure = () => {
      // Measure one full product at a time, even when both are stacked in normal flow.
      const { paddingTop, paddingBottom } = getComputedStyle(stage);
      const reserved = parseFloat(paddingTop) + parseFloat(paddingBottom) + heading.offsetHeight
        + parseFloat(getComputedStyle(notes).marginTop);
      const available = document.documentElement.clientHeight - reserved;
      setNeedsMoreHeight(articles.some(article => article.offsetHeight > available));
    };
    const observer = new ResizeObserver(measure);
    for (const element of [heading, ...articles]) observer.observe(element);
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
  const schoolActive = useTransform(progress, value => value >= .53);
  const [school, setSchool] = useState(() => schoolActive.get());
  useMotionValueEvent(schoolActive, "change", setSchool);
  function renderTablet(product: EducationProduct) {
    const reveal = product.key === "readai" ? academyReveal : schoolReveal;
    return <EducationTablet key={product.key} product={product} reveal={reduced || (!paired && stacked) ? visible : reveal} />;
  }
  return <section ref={section} id="education" className="vc-education" data-paired={paired} data-stacked={stacked} aria-labelledby="education-title">
    <div className="vc-education-stage">
      <div className="vc-shell vc-education-layout">
        <header className="vc-education-heading"><h2 id="education-title">학원과 학교의 읽기 지도</h2></header>
        <div className="vc-education-notes">
          {classroomProducts.map(product => {
            const showing = stacked || (product.key === "school") === school;
            return <motion.article key={product.key} data-edition={product.key} className="vc-education-product"
              aria-hidden={!showing} inert={!showing} initial={false} animate={{ opacity: showing ? 1 : 0, y: showing ? 0 : 8 }}
              transition={{ duration: showing && !stacked ? .24 : 0 }}>
              <div>
                <h3>{product.short}<small>{product.edition}</small></h3>
                <h4>{product.lesson}</h4>
                <p className="vc-application">{product.application}</p>
                <div className="vc-teacher-note"><p>교사의 피드백 · 활용 예시</p><blockquote>“{product.feedback}”</blockquote></div>
              </div>
              {!paired && renderTablet(product)}
            </motion.article>;
          })}
        </div>
        <div ref={pair} className="vc-edu-pair" role="group" aria-label="학원용과 학교용 태블릿 비교">
          {paired && classroomProducts.map(renderTablet)}
        </div>
      </div>
    </div>
  </section>;
}

function ProductComparison() {
  const reduced = useReducedMotion();
  return (
    <section id="compare" className="vc-comparison vc-shell" aria-labelledby="comparison-title">
      <Reveal className="vc-section-head"><h2 id="comparison-title">제품 선택표</h2></Reveal>
      <table className="vc-table" aria-labelledby="comparison-title">
        <thead><tr>{["제품", "주 사용자", "이런 상황에 적합", "확인할 수 있는 결과"].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{products.map((product, i) => <motion.tr key={product.key} className="vc-reveal"
          initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .2 }} transition={{ ...sceneTransition, delay: reduced ? 0 : i * .06 }}>
          <th scope="row"><a href={product.homepage}>{product.short}</a></th>
          <td><span aria-hidden="true">주 사용자</span>{product.audience}</td>
          <td><span aria-hidden="true">이런 상황에 적합</span>{product.situation}</td>
          <td><span aria-hidden="true">확인할 수 있는 결과</span>{product.result}</td>
        </motion.tr>)}</tbody>
      </table>
    </section>
  );
}

function ReadingDemoDialog({ dismiss }: { dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const position = useMotionValue(0);
  const [layer, setLayer] = useState<"path" | "heat">("path");
  const [reportAt, setReportAt] = useState<number | null>(null);
  const reporting = reportAt !== null;
  const showLayer = (next: "path" | "heat") => { setReportAt(null); setLayer(next); };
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
    <dialog ref={dialog} className="vc-dialog" data-report={reporting || undefined} aria-labelledby="experience-title" onCancel={event => { event.preventDefault(); dismiss(); }}
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("button:enabled, input:enabled, select:enabled"))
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
        <div><p className="vc-kicker">지문 읽기</p><h2 id="experience-title">{reporting ? "읽기 리포트" : "시선 기록 예시"}</h2></div>
        <button className="vc-icon-button" aria-label="창 닫기" onClick={dismiss}><X size={20} /></button>
      </header>
      <div className="vc-dialog-body">
        <p className="vc-dialog-copy">{reporting ? "지문 위에 남은 시선과 학생이 쓴 답을 함께 살펴보세요." : "미리 만든 시선 기록을 재생합니다. 주황색 실선은 읽은 순서, 파란 점선은 앞 어절로 돌아간 길입니다."}</p>
        <div className="vc-mode-bar" role="group" aria-label="읽기 기록 보기">
          <button aria-pressed={!reporting && layer === "path"} onClick={() => showLayer("path")}>시선 경로</button>
          <button aria-pressed={!reporting && layer === "heat"} onClick={() => showLayer("heat")}>히트맵</button>
          <button aria-pressed={reporting} onClick={() => setReportAt(position.get())}>읽기 리포트</button>
        </div>
        <div className="vc-expanded" hidden={reporting}><Tablet><Playback layer={layer} active={!reporting} position={position} /></Tablet></div>
        {reportAt !== null && <ReadingReport capturedTime={reportAt} />}
      </div>
    </dialog>
  );
}

export default function Page() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const openDemo = (trigger: HTMLButtonElement) => {
    trigger.focus({ preventScroll: true });
    setMenuOpen(false);
    setDemoOpen(true);
  };
  const navLinks = navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>);
  return (
    <div id="top" className="vc min-h-screen">
      <a className="vc-skip" href="#main">본문 바로가기</a>
      <header className="vc-header sticky top-0 z-40 backdrop-blur-xl">
        <div className="vc-shell vc-header-row">
          <Brand />
          <nav className="vc-desktop-nav" aria-label="주 메뉴">{navLinks}</nav>
          <a className="vc-nav-cta" href={eyedidSdkUrl} onClick={() => setMenuOpen(false)}>SDK 체험하기 <ArrowUpRight size={15} aria-hidden="true" /></a>
          <button className="vc-menu-button vc-icon-button" ref={menuButton} aria-expanded={menuOpen} aria-controls="mobile-nav"
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"} onClick={() => setMenuOpen(!menuOpen)}
            onKeyDown={e => { if (e.key === "Escape") setMenuOpen(false); }}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
        <nav id="mobile-nav" className="vc-mobile-nav" hidden={!menuOpen} aria-label="모바일 주 메뉴"
          onKeyDown={e => { if (e.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } }}>{navLinks}</nav>
      </header>
      <main id="main">
        <section className="vc-hero" aria-labelledby="hero-title">
          <div className="vc-shell vc-hero-grid">
            <div className="vc-hero-copy">
              <p className="vc-kicker">AI EYE TRACKING</p>
              <h1 id="hero-title">카메라 한 대로,<br /> <span className="vc-hero-focus"><em>시선의 움직임</em>을</span> 읽습니다.</h1>
              <p className="vc-intro">{companyIntro}</p>
              <div className="vc-actions">
                <a className="vc-primary" href={eyedidSdkUrl}>SDK 무료 체험하기 <ArrowRight size={17} aria-hidden="true" /></a>
                <button className="vc-secondary" onClick={event => openDemo(event.currentTarget)}><Play size={15} aria-hidden="true" />시선 기록 예시 보기</button>
              </div>
            </div>
            <div id="reading-preview" className="vc-showcase"><Tablet angled><Playback active={!demoOpen} startAt={returnPause} /></Tablet></div>
          </div>
        </section>
        <Story /><EducationSection /><ProductComparison /><Platforms />
      </main>
      <footer className="vc-footer"><div className="vc-shell"><Brand /><a href="#top">맨 위로 <ArrowUp size={15} /></a></div></footer>
      {demoOpen && <ReadingDemoDialog dismiss={() => setDemoOpen(false)} />}
    </div>
  );
}
