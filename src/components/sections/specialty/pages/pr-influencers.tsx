/**
 * What only PR & Influencers shows (D178, D295): the hero's "news spreads" scene, a living ground
 * behind the hero and "the way", and six frame pictures, each in two or three layers that move at
 * different depths (with the pointer on desktop, with the scroll on touch). A service, not a
 * roster: creators are seen from behind or only their hands, and no picture names a person, a
 * handle or a count. Every picture is an example and says so. The pictures are Flow stills (D202),
 * cut into layers where they need it. Each frame is one picture to screen readers, described by
 * its `alt`; the film is decorative, as on every specialty page.
 */
import "./pr-influencers.css";
import Image from "next/image";
import { useLocale } from "next-intl";
import { DepthField } from "@/components/ui/depth-field";
import { DepthLayer } from "@/components/ui/depth-layer";
import { ExampleTag } from "@/components/ui/example-tag";
import type { FilmData, NewsObject, ScreenWords } from "@/content/specialty-pages";
import { type Locale, localeDir } from "@/lib/locale";
import { onQuad, type Quad } from "@/lib/perspective";
import { Cutout, type Drawn, Fill, FILM_SIZES, nth, type PageKinds } from "../frame-parts";

/** One `sizes` for every small copy of the three style pictures, so each is downloaded once. */
const THUMB_SIZES = "(min-width: 1024px) 180px, 120px";

/** A play sign on a post's picture. */
function PlaySign() {
  return (
    <svg className="pi-play" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" />
      <path d="M10 8l6 4-6 4z" />
    </svg>
  );
}

/** One digit of the phone's timer: a column of digits 0 to count − 1 that rolls (pr-influencers.css). */
function Digits({ className, count }: { className: string; count: number }) {
  return (
    <span className="pi-roll">
      <span className={className}>
        {Array.from({ length: count }, (_, d) => (
          <b key={d}>{d}</b>
        ))}
      </span>
    </span>
  );
}

/** A tick, popping in as a criterion is met. */
function Tick() {
  return (
    <svg className="pi-tick" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

/** Where the camera flashes go off in the crowd, on the launch photo (its own percentages), one after another. */
const FLASHES = [
  { x: "19%", y: "38%" },
  { x: "77%", y: "57%" },
  { x: "20%", y: "54%" },
  { x: "90%", y: "61%" },
  { x: "35%", y: "47%" },
];

/** The hero's scene, layer by layer: the launch, its flashes, the objects from the sides, the post cards, the hands filming, the objects leaving the phone. */
function NewsSpread({ film }: { film: Extract<FilmData, { kind: "news-spread" }> }) {
  const placed = (name: NewsObject, z: number) => (
    <DepthLayer key={name} z={z} className={`pi-o pi-o-${name}`}>
      <div className="pi-in">
        <div className="pi-float" data-floats>
          <Cutout src={film.objects[name]} sizes="(min-width: 1024px) 130px, 80px" />
        </div>
      </div>
    </DepthLayer>
  );
  return (
    <DepthField className="pi-show">
      <DepthLayer z={2}>
        <div className="sp-cover pi-launch">
          <Fill src={film.launch} sizes={FILM_SIZES} eager blur={film.blur} />
          {FLASHES.map((f, i) => (
            <i key={f.x + f.y} className="pi-flash" style={{ left: f.x, top: f.y, ...nth(i) }} />
          ))}
        </div>
      </DepthLayer>
      {placed("megaphone", 5)}
      {placed("microphone", 7)}
      {placed("camera", 6)}
      <DepthLayer z={9}>
        {film.posts.map((src, i) => (
          <div key={src} className="pi-card" style={nth(i)}>
            <div className="pi-card-in">
              <Fill src={src} sizes={THUMB_SIZES} />
              <PlaySign />
            </div>
          </div>
        ))}
      </DepthLayer>
      <DepthLayer z={12}>
        <div className="pi-hands-rise">
          <div className="pi-hands">
            <Image src={film.hands} alt="" width={847} height={558} sizes="(min-width: 1024px) 400px, 92vw" loading="eager" className="pi-hands-img" />
            {/* The phone films this launch: a live copy of the back layer on its screen, with a recording dot and a timer. */}
            <div className="pi-screen">
              <div className="pi-screen-in">
                {/* The same sizes as the back layer, so the browser reuses its download. */}
                <Fill src={film.launch} sizes={FILM_SIZES} />
              </div>
              <span className="pi-rec lat">
                <i />
                <span>
                  {"00:"}
                  <Digits className="pi-tens" count={6} />
                  <Digits className="pi-ones" count={10} />
                </span>
              </span>
            </div>
          </div>
        </div>
      </DepthLayer>
      {placed("star", 14)}
      {placed("comment", 16)}
      {placed("heart", 18)}
      <ExampleTag className="sp-ex sp-film-ex" />
      {/* Times the scene: it ends when this mark's animation does (8s); the objects float on. */}
      <i className="sp-scene-end" data-scene-end />
    </DepthField>
  );
}

/** I. A press conference behind, moving slowly; the press release lands in front, the microphone closest. */
function Press({ visual, words }: Drawn<"press">) {
  return (
    <DepthField className="sp-v pi-v pi-press" role="img" aria-label={words.alt}>
      <DepthLayer z={3}>
        <div className="sp-cover pi-drift">
          <Fill src={visual.src} />
        </div>
      </DepthLayer>
      <DepthLayer z={8}>
        <article className="pi-paper pi-release">
          <b className="pi-label">{words.label}</b>
          <small>{words.release}</small>
          <strong>{words.headline}</strong>
          <small>{words.place}</small>
          <p>{words.body}</p>
          <p className="pi-more">{words.availability}</p>
          <small className="pi-more">{words.contact}</small>
        </article>
      </DepthLayer>
      <DepthLayer z={14}>
        <div className="pi-mic">
          <Cutout src={visual.mic} sizes="80px" />
        </div>
      </DepthLayer>
      <ExampleTag className="sp-ex" />
    </DepthField>
  );
}

/** II. A campaign board over the planning wall: its goal, audience and platforms, and five phases filling in along a timeline. */
function PlanBoard({ visual, words }: Drawn<"plan-board">) {
  const phases = [words.plan, words.match, words.brief, words.publish, words.report];
  // Two phases carry a picture: what the matched creators film, and what goes out.
  const shots: Record<number, string> = { 1: visual.shots[0], 3: visual.shots[1] };
  return (
    <DepthField className="sp-v pi-v pi-plan" role="img" aria-label={words.alt}>
      <DepthLayer z={3}>
        <div className="sp-cover pi-soft">
          <Fill src={visual.src} />
        </div>
      </DepthLayer>
      <DepthLayer z={9}>
        <div className="pi-paper pi-board">
          <dl className="pi-facts">
            <div>
              <dt>{words.goal}</dt>
              <dd>{words.goalText}</dd>
            </div>
            <div>
              <dt>{words.audience}</dt>
              <dd>{words.audienceText}</dd>
            </div>
            <div className="pi-wide">
              <dt>{words.platforms}</dt>
              <dd className="pi-chips">
                {[words.instagram, words.tiktok, words.snapchat, words.youtube].map((p, i) => (
                  <span key={p} style={nth(i)}>
                    {p}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          <ol className="pi-phases">
            {phases.map((phase, i) => (
              <li key={phase} style={nth(i)}>
                <i />
                <b>{phase}</b>
                {shots[i] && (
                  <span className="pi-shot">
                    <Fill src={shots[i]} sizes={THUMB_SIZES} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </DepthLayer>
      <ExampleTag className="sp-ex" />
    </DepthField>
  );
}

/** III. Three styles of content, never people: the brand's criteria tick in, the style that fits comes forward, and the shortlist is ready. */
function Styles({ visual, words }: Drawn<"styles">) {
  const labels = [words.food, words.travel, words.gifts];
  const criteria = [
    [words.audience, words.audienceText],
    [words.style, words.styleText],
    [words.values, words.valuesText],
    [words.platform, words.platformText],
  ];
  return (
    <DepthField className="sp-v pi-v pi-styles" role="img" aria-label={words.alt}>
      {visual.styles.map((src, i) => (
        <DepthLayer key={src} z={4 + i * 3} className={`pi-style-${i}`}>
          <figure className="pi-style" style={nth(i)}>
            <span>
              <Fill src={src} sizes={THUMB_SIZES} />
            </span>
            <figcaption>{labels[i]}</figcaption>
          </figure>
        </DepthLayer>
      ))}
      <DepthLayer z={13}>
        <div className="pi-paper pi-criteria">
          <ul>
            {criteria.map(([name, value], i) => (
              <li key={name} style={nth(i)}>
                <Tick />
                <span>
                  <small>{name}</small>
                  <b>{value}</b>
                </span>
              </li>
            ))}
          </ul>
          <b className="pi-shortlist">{words.shortlist}</b>
        </div>
      </DepthLayer>
      <ExampleTag className="sp-ex" />
    </DepthField>
  );
}

/** IV. The perfume shoot behind, and the written brief on its clipboard in front, its "Say" and "Avoid" writing themselves in. */
function Brief({ visual, words }: Drawn<"brief">) {
  const list = (title: string, lines: string[], className?: string) => (
    <div className={className}>
      <b>{title}</b>
      <ul>
        {lines.map((line, i) => (
          <li key={line} style={nth(i)}>
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <DepthField className="sp-v pi-v pi-brief" role="img" aria-label={words.alt}>
      <DepthLayer z={3}>
        <div className="sp-cover pi-drift">
          <Fill src={visual.src} />
        </div>
      </DepthLayer>
      <DepthLayer z={10}>
        <div className="pi-clipboard">
          <i className="pi-clip" />
          <div className="pi-paper pi-sheet">
            <strong>{words.title}</strong>
            {list(words.messages, [words.message1, words.message2, words.message3])}
            <div className="pi-columns">
              {list(words.say, [words.say1, words.say2, words.say3], "pi-say")}
              {list(words.avoid, [words.avoid1, words.avoid2, words.avoid3], "pi-avoid")}
            </div>
          </div>
        </div>
      </DepthLayer>
      <ExampleTag className="sp-ex" />
    </DepthField>
  );
}

/** V. A posting calendar whose four posts go from awaiting approval to approved to live, and a phone in front showing the post that just went live. */
function Posting({ visual, words }: Drawn<"posting">) {
  return (
    <DepthField className="sp-v pi-v pi-posting" role="img" aria-label={words.alt}>
      <DepthLayer z={3}>
        <div className="sp-cover pi-soft">
          <Fill src={visual.src} />
        </div>
      </DepthLayer>
      <DepthLayer z={8}>
        <ol className="pi-paper pi-calendar">
          {visual.posts.map((src, i) => (
            <li key={i} style={nth(i)}>
              <span className="pi-cal-shot">
                <Fill src={src} sizes={THUMB_SIZES} />
              </span>
              <b>
                {words.post} <span className="lat">{i + 1}</span>
              </b>
              <span className="pi-status">
                <span>{words.awaiting}</span>
                <span>{words.approved}</span>
                <span>{words.live}</span>
              </span>
            </li>
          ))}
        </ol>
      </DepthLayer>
      <DepthLayer z={14}>
        <div className="pi-phone">
          <div className="pi-phone-in">
            <Fill src={visual.posts[3]} sizes={THUMB_SIZES} />
            <PlaySign />
            <em>{words.live}</em>
          </div>
        </div>
      </DepthLayer>
      <ExampleTag className="sp-ex" />
    </DepthField>
  );
}

/** The meeting room's wall screen in the report photo (1600×900 box; measured), and the flat report laid on it. */
const WALL: Quad = [
  [144, 136],
  [672, 239],
  [672, 562],
  [144, 555],
];
const SHEET = { w: 300, h: 240 };
const wall = onQuad(WALL, SHEET.w, SHEET.h);

/** A path through the sheet's points, as they fall on the wall screen. */
const onWall = (points: [number, number][], close = true) => `M${points.map(([x, y]) => wall.point(x, y).join(" ")).join("L")}${close ? "Z" : ""}`;

/** The report's line, rising to the end of its time: left to right in both languages, with the posts beside it. */
const RISE: [number, number][] = [
  [20, 206],
  [48, 196],
  [76, 200],
  [104, 178],
  [132, 182],
  [160, 156],
  [186, 132],
];

/** A box on the sheet, from its corner x, y, w wide and h high. */
const box = (x: number, y: number, w: number, h: number): [number, number][] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** The report's drawn parts, the same in both languages: the sheet, the area under the line, the line, and the cover that uncovers it. */
const WALL_PATHS = {
  sheet: onWall(box(0, 0, SHEET.w, SHEET.h)),
  area: onWall([...RISE, [RISE[RISE.length - 1][0], 214], [RISE[0][0], 214]]),
  line: onWall(RISE, false),
  cover: onWall(box(14, 120, 180, 98)),
};

/** VI. The meeting room's screen filled with the report: three figures, a rising line and the posts; the next campaign's notes in front. */
function Report({ visual, words }: Drawn<"report">) {
  const dir = localeDir(useLocale() as Locale);
  // Where a line of text that starts x from the sheet's start side begins, mirrored in Arabic.
  const fromStart = (x: number) => (dir === "rtl" ? SHEET.w - x : x);
  const figures = [
    [words.reach, words.reachValue],
    [words.saves, words.savesValue],
    [words.clicks, words.clicksValue],
  ];
  const textAt = (x: number, y: number) => ({ transform: wall.matrix(fromStart(x), y), direction: dir }) as const;
  return (
    <DepthField className="sp-v pi-v pi-report" role="img" aria-label={words.alt}>
      <DepthLayer z={3}>
        <div className="sp-cover pi-room">
          <Fill src={visual.src} />
          <svg className="pi-wall" viewBox="0 0 1600 900" aria-hidden="true">
            <path d={WALL_PATHS.sheet} className="pi-wall-bg" />
            <text {...textAt(20, 34)} className="pi-wall-h">
              {words.title}
            </text>
            {figures.map(([label, value], i) => (
              <g key={label} className="pi-wall-fig" style={nth(i)}>
                <text {...textAt(20 + i * 92, 70)} className="pi-wall-l">
                  {label}
                </text>
                <text {...textAt(20 + i * 92, 102)} className="pi-wall-v lat">
                  {value}
                </text>
              </g>
            ))}
            <path d={WALL_PATHS.area} className="pi-wall-area" />
            <path d={WALL_PATHS.line} className="pi-wall-line" />
            <path d={WALL_PATHS.cover} className="pi-wall-cover" />
            {visual.thumbs.map((src, i) => (
              <image
                key={src}
                href={src}
                width="38"
                height="38"
                preserveAspectRatio="xMidYMid slice"
                transform={wall.matrix(206 + (i % 2) * 44, 124 + Math.floor(i / 2) * 46)}
                className="pi-wall-post"
                style={nth(i)}
              />
            ))}
          </svg>
        </div>
      </DepthLayer>
      <DepthLayer z={12}>
        <div className="pi-note">
          <b>{words.next}</b>
          <ul>
            <li>{words.next1}</li>
            <li>{words.next2}</li>
          </ul>
        </div>
      </DepthLayer>
      <ExampleTag className="sp-ex" />
    </DepthField>
  );
}

/** PR & Influencers' own kinds, for its route: the scene and the six layered frames. */
// The copy is checked against SCREEN_KEYS by the tests, so its words can be typed by them.
export const kinds: PageKinds = {
  Visual({ visual, screen }) {
    switch (visual.kind) {
      case "press":
        return <Press visual={visual} words={screen as ScreenWords<"press">} />;
      case "plan-board":
        return <PlanBoard visual={visual} words={screen as ScreenWords<"plan-board">} />;
      case "styles":
        return <Styles visual={visual} words={screen as ScreenWords<"styles">} />;
      case "brief":
        return <Brief visual={visual} words={screen as ScreenWords<"brief">} />;
      case "posting":
        return <Posting visual={visual} words={screen as ScreenWords<"posting">} />;
      case "report":
        return <Report visual={visual} words={screen as ScreenWords<"report">} />;
      default:
        return null;
    }
  },
  Scene: ({ film }) => (film.kind === "news-spread" ? <NewsSpread film={film} /> : null),
};
