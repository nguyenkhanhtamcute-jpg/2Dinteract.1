import type { ScoreResult } from "@/lib/scoring";

type Mood = "happy" | "excited" | "sad" | "flat" | "worried" | "sleep";
type ArmPose =
  | "sides"
  | "up"
  | "ear"
  | "clap"
  | "point"
  | "shield"
  | "hip"
  | "watch"
  | "plate"
  | "binoculars";
type LegPose = "stand" | "walk" | "jump";

type SceneKey =
  | "listening"
  | "celebrate"
  | "binoculars"
  | "tiny"
  | "filler"
  | "turtle"
  | "rocket";

interface SceneContent {
  key: SceneKey;
  caption: string;
}

const stroke = {
  stroke: "currentColor",
  strokeWidth: 3.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};
const thin = { ...stroke, strokeWidth: 2 };

const GROUND = 196;

function Face({ x, y, mood }: { x: number; y: number; mood: Mood }) {
  if (mood === "sleep") {
    return (
      <g>
        <path d={`M ${x - 7} ${y - 2} q 3 3 5.5 0`} {...thin} />
        <path d={`M ${x + 1.5} ${y - 2} q 3 3 5.5 0`} {...thin} />
        <circle cx={x} cy={y + 5} r={1.2} fill="currentColor" />
      </g>
    );
  }
  return (
    <g>
      <circle cx={x - 4.5} cy={y - 3} r={1.7} fill="currentColor" />
      <circle cx={x + 4.5} cy={y - 3} r={1.7} fill="currentColor" />
      {mood === "happy" && (
        <path d={`M ${x - 5} ${y + 3} q 5 5 10 0`} {...thin} />
      )}
      {mood === "excited" && (
        <ellipse cx={x} cy={y + 5} rx={3.5} ry={4.5} fill="currentColor" />
      )}
      {mood === "sad" && (
        <path d={`M ${x - 5} ${y + 7} q 5 -5 10 0`} {...thin} />
      )}
      {mood === "flat" && (
        <path d={`M ${x - 4} ${y + 5} L ${x + 4} ${y + 5}`} {...thin} />
      )}
      {mood === "worried" && (
        <path
          d={`M ${x - 5} ${y + 5} q 2.5 -3.5 5 0 q 2.5 3.5 5 0`}
          {...thin}
        />
      )}
    </g>
  );
}

function Arms({
  x,
  sh,
  pose,
  flip,
}: {
  x: number;
  sh: number;
  pose: ArmPose;
  flip: boolean;
}) {
  const f = flip ? -1 : 1;
  switch (pose) {
    case "up":
      return (
        <>
          <path d={`M ${x} ${sh} L ${x - 15} ${sh - 26}`} {...stroke} />
          <path d={`M ${x} ${sh} L ${x + 15} ${sh - 26}`} {...stroke} />
        </>
      );
    case "ear":
      return (
        <path
          d={`M ${x} ${sh} L ${x + 12 * f} ${sh + 8} L ${x + 14 * f} ${sh - 13}`}
          {...stroke}
        />
      );
    case "clap":
      return (
        <>
          <path
            d={`M ${x} ${sh} L ${x - 12} ${sh - 16}`}
            {...stroke}
            className="anim-clap-left"
          />
          <path
            d={`M ${x} ${sh} L ${x - 3} ${sh - 19}`}
            {...stroke}
            className="anim-clap-right"
          />
        </>
      );
    case "point":
      return <path d={`M ${x} ${sh} L ${x + 18 * f} ${sh + 6}`} {...stroke} />;
    case "shield":
      return (
        <>
          <path d={`M ${x} ${sh} L ${x - 9} ${sh - 10}`} {...stroke} />
          <path d={`M ${x} ${sh} L ${x + 9} ${sh - 10}`} {...stroke} />
        </>
      );
    case "hip":
      return (
        <path
          d={`M ${x} ${sh} L ${x - 13} ${sh + 9} L ${x - 6} ${sh + 14}`}
          {...stroke}
        />
      );
    case "watch":
      return (
        <>
          <path
            d={`M ${x} ${sh} L ${x + 11} ${sh + 4} L ${x + 9} ${sh - 8}`}
            {...stroke}
          />
          <circle cx={x + 9} cy={sh - 8} r={3.5} {...thin} />
        </>
      );
    case "plate":
      return <path d={`M ${x} ${sh} L ${x + 17} ${sh + 10}`} {...stroke} />;
    case "binoculars":
      return (
        <>
          <path d={`M ${x} ${sh} L ${x - 11} ${sh - 9}`} {...stroke} />
          <path d={`M ${x} ${sh} L ${x + 2} ${sh - 12}`} {...stroke} />
        </>
      );
    default:
      return (
        <>
          <path d={`M ${x} ${sh} L ${x - 13} ${sh + 16}`} {...stroke} />
          <path d={`M ${x} ${sh} L ${x + 13} ${sh + 16}`} {...stroke} />
        </>
      );
  }
}

function Person({
  x,
  mood = "happy",
  arms = "sides",
  legs = "stand",
  flip = false,
  lean = 0,
  className,
}: {
  x: number;
  mood?: Mood;
  arms?: ArmPose;
  legs?: LegPose;
  flip?: boolean;
  lean?: number;
  className?: string;
}) {
  const hy = GROUND - 76;
  const neck = GROUND - 64;
  const hip = GROUND - 36;
  const sh = GROUND - 58;

  const legsPaths =
    legs === "walk" ? (
      <>
        <path d={`M ${x} ${hip} L ${x - 16} ${GROUND}`} {...stroke} />
        <path d={`M ${x} ${hip} L ${x + 13} ${GROUND}`} {...stroke} />
      </>
    ) : legs === "jump" ? (
      <>
        <path d={`M ${x} ${hip} L ${x - 14} ${GROUND - 6}`} {...stroke} />
        <path d={`M ${x} ${hip} L ${x + 15} ${GROUND - 9}`} {...stroke} />
      </>
    ) : (
      <>
        <path d={`M ${x} ${hip} L ${x - 10} ${GROUND}`} {...stroke} />
        <path d={`M ${x} ${hip} L ${x + 10} ${GROUND}`} {...stroke} />
      </>
    );

  return (
    <g
      className={className}
      transform={
        lean !== 0 ? `rotate(${lean} ${x} ${GROUND})` : undefined
      }
    >
      <path d={`M ${x} ${neck} L ${x} ${hip}`} {...stroke} />
      {legsPaths}
      <Arms x={x} sh={sh} pose={arms} flip={flip} />
      <circle cx={x} cy={hy} r={12} {...stroke} />
      <Face x={x} y={hy} mood={mood} />
    </g>
  );
}

function Bubble({
  x,
  y,
  w,
  lines,
  tailTo,
}: {
  x: number;
  y: number;
  w: number;
  lines: string[];
  tailTo: { x: number; y: number };
}) {
  const h = lines.length * 19 + 12;
  const cx = x + w / 2;
  const ty = y + h;
  const dir = tailTo.x > cx ? 1 : -1;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={14}
        className="fill-background"
        stroke="currentColor"
        strokeWidth={2}
      />
      <path
        d={`M ${cx + dir * 10} ${ty - 1} L ${tailTo.x} ${tailTo.y} L ${
          cx + dir * 24
        } ${ty - 1}`}
        className="fill-background"
        stroke="currentColor"
        strokeWidth={2}
      />
      {lines.map((line, i) => (
        <text
          key={i}
          x={cx}
          y={y + 24 + i * 19}
          textAnchor="middle"
          fontSize={13}
          fontWeight={500}
          className="fill-foreground"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function FloatText({
  x,
  y,
  children,
  delay = 0,
  size = 15,
}: {
  x: number;
  y: number;
  children: string;
  delay?: number;
  size?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={600}
      fontStyle="italic"
      className="anim-float fill-foreground"
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </text>
  );
}

function Confetti({ x, y, color, delay }: { x: number; y: number; color: string; delay: number }) {
  return (
    <rect
      x={x}
      y={y}
      width={7}
      height={7}
      rx={1.5}
      fill={color}
      className="anim-float"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

function SceneFrame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 420 240"
      className="mx-auto h-auto w-full max-w-md text-foreground xl:max-w-lg"
      role="img"
      aria-label="Stick figure visualization of your answer"
    >
      <line
        x1={24}
        y1={GROUND}
        x2={396}
        y2={GROUND}
        {...thin}
        strokeDasharray="1 9"
      />
      {children}
    </svg>
  );
}

/* ---------------- Scenes ---------------- */

function ListeningScene({ recording }: { recording: boolean }) {
  const hy = GROUND - 76;
  return (
    <SceneFrame>
      <Person x={175} arms="ear" mood="happy" lean={6} />
      <Person x={262} arms="sides" mood="happy" />
      {recording && (
        <g>
          <path
            d={`M 196 ${hy - 12} a 9 9 0 0 1 0 18`}
            {...thin}
            className="anim-wiggle"
          />
          <path
            d={`M 202 ${hy - 19} a 15 15 0 0 1 0 32`}
            {...thin}
            className="anim-wiggle"
            style={{ animationDelay: "0.25s" }}
          />
        </g>
      )}
      <Bubble
        x={92}
        y={26}
        w={210}
        lines={[recording ? "We're listening closely..." : "Ready when you are!"]}
        tailTo={{ x: 182, y: 104 }}
      />
    </SceneFrame>
  );
}

function CelebrateScene() {
  return (
    <SceneFrame>
      <g className="anim-jump">
        <Person x={172} arms="up" legs="jump" mood="excited" />
      </g>
      <Person x={266} arms="clap" legs="stand" mood="happy" />
      <path d={`M 246 122 q -6 -4 -8 -10`} {...thin} />
      <path d={`M 240 128 q -8 -2 -12 -6`} {...thin} />
      <Confetti x={110} y={92} color="#14b8a6" delay={0} />
      <Confetti x={210} y={70} color="#f59e0b" delay={0.35} />
      <Confetti x={320} y={96} color="#10b981" delay={0.7} />
      <Confetti x={140} y={140} color="#f43f5e" delay={1.05} />
      <Confetti x={300} y={140} color="#14b8a6" delay={1.4} />
      <Bubble
        x={120}
        y={18}
        w={180}
        lines={["Woohoo! Nailed it!"]}
        tailTo={{ x: 182, y: 100 }}
      />
    </SceneFrame>
  );
}

function BinocularsScene() {
  const hy = GROUND - 76;
  return (
    <SceneFrame>
      <Person x={150} arms="binoculars" legs="stand" mood="worried" flip />
      <circle cx={140} cy={hy - 3} r={5.5} {...thin} />
      <circle cx={151} cy={hy - 3} r={5.5} {...thin} />
      <path d={`M 124 ${hy - 3} L 74 ${hy - 3}`} {...thin} strokeDasharray="3 6" />
      <text x={62} y={hy + 2} fontSize={16} fontWeight={700} className="fill-foreground">
        ?
      </text>
      {/* baby sleeping right next to the searcher */}
      <g>
        <circle cx={204} cy={GROUND - 8} r={6.5} {...stroke} />
        <Face x={204} y={GROUND - 8} mood="sleep" />
        <path d={`M 211 ${GROUND - 7} L 232 ${GROUND - 5}`} {...stroke} />
        <path d={`M 232 ${GROUND - 5} L 242 ${GROUND - 1}`} {...thin} />
        <path d={`M 218 ${GROUND - 6} L 220 ${GROUND - 12}`} {...thin} />
      </g>
      <FloatText x={212} y={GROUND - 26} delay={0}>
        z
      </FloatText>
      <FloatText x={224} y={GROUND - 40} delay={0.8} size={18}>
        z
      </FloatText>
      <FloatText x={238} y={GROUND - 56} delay={1.6} size={21}>
        z
      </FloatText>
      <Bubble
        x={196}
        y={16}
        w={206}
        lines={["The baby is right here!"]}
        tailTo={{ x: 158, y: 106 }}
      />
    </SceneFrame>
  );
}

function TinyAnswerScene() {
  return (
    <SceneFrame>
      <Person x={150} arms="plate" legs="stand" mood="worried" />
      <ellipse cx={172} cy={GROUND - 47} rx={9} ry={2.5} {...thin} />
      <circle cx={172} cy={GROUND - 51} r={2} fill="currentColor" />
      <Person x={262} arms="sides" legs="stand" mood="excited" />
      <ellipse cx={262} cy={GROUND - 71} rx={4.5} ry={6.5} fill="currentColor" />
      <Bubble
        x={116}
        y={18}
        w={200}
        lines={["Still hungry for details!"]}
        tailTo={{ x: 254, y: 108 }}
      />
    </SceneFrame>
  );
}

function FillerScene() {
  return (
    <SceneFrame>
      <Person x={165} arms="sides" legs="stand" mood="worried" />
      <path
        d={`M 165 ${GROUND - 58} q 16 2 4 14 q -14 10 6 13`}
        {...stroke}
      />
      <path d={`M 178 ${GROUND - 90} L 183 ${GROUND - 96}`} {...thin} />
      <path d={`M 186 ${GROUND - 84} L 193 ${GROUND - 88}`} {...thin} />
      <Person x={272} arms="watch" legs="stand" mood="flat" flip />
      <FloatText x={196} y={104} delay={0}>
        um...
      </FloatText>
      <FloatText x={220} y={86} delay={0.9}>
        uh...
      </FloatText>
      <FloatText x={200} y={70} delay={1.8}>
        you know...
      </FloatText>
      <Bubble
        x={204}
        y={132}
        w={196}
        lines={["Um... uh... I forgot my point!"]}
        tailTo={{ x: 176, y: 130 }}
      />
    </SceneFrame>
  );
}

function TurtleScene() {
  return (
    <SceneFrame>
      <Person x={158} arms="point" legs="walk" mood="flat" />
      {/* snail confidently overtaking */}
      <g>
        <circle cx={300} cy={GROUND - 16} r={13} {...stroke} />
        <path d={`M 294 ${GROUND - 16} a 7 7 0 0 1 9 6`} {...thin} />
        <path
          d={`M 287 ${GROUND} Q 296 ${GROUND - 9} 312 ${GROUND - 4}`}
          {...stroke}
        />
        <circle cx={314} cy={GROUND - 6} r={4.5} {...stroke} />
        <path d={`M 316 ${GROUND - 10} L 321 ${GROUND - 17}`} {...thin} />
        <path d={`M 313 ${GROUND - 10} L 315 ${GROUND - 18}`} {...thin} />
        <circle cx={315.5} cy={GROUND - 7} r={1} fill="currentColor" />
        <path d={`M 336 ${GROUND - 4} L 352 ${GROUND - 4}`} {...thin} />
        <path d={`M 340 ${GROUND - 11} L 354 ${GROUND - 11}`} {...thin} />
      </g>
      <Bubble
        x={196}
        y={20}
        w={206}
        lines={["Even I'm faster!"]}
        tailTo={{ x: 306, y: 110 }}
      />
    </SceneFrame>
  );
}

function RocketScene() {
  return (
    <SceneFrame>
      <g transform={`rotate(14 160 ${GROUND})`}>
        <Person x={160} arms="point" legs="walk" mood="excited" flip />
      </g>
      <path d={`M 96 118 L 128 118`} {...thin} />
      <path d={`M 84 134 L 122 134`} {...thin} />
      <path d={`M 98 150 L 126 150`} {...thin} />
      <Person x={296} arms="shield" legs="stand" mood="sad" />
      <path d={`M 288 ${GROUND - 90} L 280 ${GROUND - 96}`} {...thin} />
      <path d={`M 296 ${GROUND - 91} L 292 ${GROUND - 99}`} {...thin} />
      <path d={`M 304 ${GROUND - 90} L 302 ${GROUND - 97}`} {...thin} />
      <Bubble
        x={172}
        y={20}
        w={210}
        lines={["Slow down, please!"]}
        tailTo={{ x: 290, y: 110 }}
      />
    </SceneFrame>
  );
}

/* ---------------- Scene selection ---------------- */

function selectScene(
  phase: "idle" | "recording" | "review",
  result: ScoreResult | null
): SceneContent {
  if (phase === "recording") {
    return {
      key: "listening",
      caption: "The figures are all ears — speak clearly and naturally.",
    };
  }
  if (phase !== "review" || !result) {
    return {
      key: "listening",
      caption: "The figures are waiting for your answer.",
    };
  }

  if (result.wordCount === 0) {
    return {
      key: "tiny",
      caption:
        "We didn't catch any words. Try speaking a little louder and closer to the microphone.",
    };
  }

  if (result.score >= 80) {
    return {
      key: "celebrate",
      caption: "Your meaning came across perfectly — the figures are celebrating!",
    };
  }

  if (result.wordCount < 15) {
    return {
      key: "tiny",
      caption: `Your answer was only ${result.wordCount} words — serve up more reasons, examples and details.`,
    };
  }
  if (result.fillerCount >= 3) {
    return {
      key: "filler",
      caption: `${result.fillerCount} filler words tangled up your answer. Pause silently instead of saying "um".`,
    };
  }
  if (result.wpm > 170) {
    return {
      key: "rocket",
      caption: `${result.wpm} words per minute is too fast to follow. Slow down and pronounce each word clearly.`,
    };
  }
  if (result.wpm < 95) {
    return {
      key: "turtle",
      caption: `${result.wpm} words per minute is quite slow. Keep the ideas flowing with fewer long pauses.`,
    };
  }
  if (result.phrasesMissed.length > 0) {
    return {
      key: "binoculars",
      caption: `You missed the key idea${
        result.phrasesMissed.length > 1 ? "s" : ""
      }: ${result.phrasesMissed.join(", ")}. The meaning was right in front of you!`,
    };
  }
  return {
    key: "celebrate",
    caption: "Good answer overall — one more polish and it will be excellent!",
  };
}

function renderScene(scene: SceneContent, recording: boolean) {
  switch (scene.key) {
    case "celebrate":
      return <CelebrateScene />;
    case "binoculars":
      return <BinocularsScene />;
    case "tiny":
      return <TinyAnswerScene />;
    case "filler":
      return <FillerScene />;
    case "turtle":
      return <TurtleScene />;
    case "rocket":
      return <RocketScene />;
    default:
      return <ListeningScene recording={recording} />;
  }
}

export function StickFigureScene({
  phase,
  result,
}: {
  phase: "idle" | "recording" | "review";
  result: ScoreResult | null;
}) {
  const scene = selectScene(phase, result);
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-border/60 bg-muted/30 p-3 sm:p-5">
        {renderScene(scene, phase === "recording")}
      </div>
      <p className="text-center text-sm leading-relaxed text-muted-foreground">
        {scene.caption}
      </p>
    </div>
  );
}
