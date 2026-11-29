import type { Prompt } from "./topics";

export interface FeedbackItem {
  tone: "good" | "ok" | "bad";
  text: string;
}

export interface ScoreResult {
  score: number;
  wordCount: number;
  fillerCount: number;
  wpm: number;
  feedback: FeedbackItem[];
  phrasesUsed: string[];
  phrasesMissed: string[];
}

const FILLER_PATTERN =
  /\b(um+|uh+|er+|ah+|hmm+|like,|you know|kind of|sort of|i mean|basically)\b/gi;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function computeScore(
  transcript: string,
  durationSeconds: number,
  prompt: Prompt
): ScoreResult {
  const words = transcript.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const fillerMatches = transcript.match(FILLER_PATTERN) ?? [];
  const fillerCount = fillerMatches.length;
  const duration = Math.max(durationSeconds, 1);
  const wpm = Math.round((wordCount / duration) * 60);

  const lengthScore = clamp((wordCount / 45) * 100, 0, 100);

  let paceScore = 60;
  if (wordCount < 8) {
    paceScore = 30;
  } else if (wpm >= 95 && wpm <= 170) {
    paceScore = 100;
  } else if (wpm < 95) {
    paceScore = clamp(60 + ((wpm - 60) / 35) * 40, 30, 100);
  } else {
    paceScore = clamp(100 - ((wpm - 170) / 60) * 30, 55, 100);
  }

  const fillerRatio = wordCount > 0 ? fillerCount / wordCount : 1;
  const fillerScore = clamp(100 - fillerRatio * 450, 0, 100);

  const lower = ` ${transcript.toLowerCase()} `;
  const phrasesUsed: string[] = [];
  const phrasesMissed: string[] = [];
  for (const phrase of prompt.keyPhrases) {
    if (lower.includes(phrase.toLowerCase())) {
      phrasesUsed.push(phrase);
    } else {
      phrasesMissed.push(phrase);
    }
  }
  const phraseScore =
    (phrasesUsed.length / Math.max(prompt.keyPhrases.length, 1)) * 100;

  const score = Math.round(
    lengthScore * 0.35 +
      paceScore * 0.2 +
      fillerScore * 0.25 +
      phraseScore * 0.2
  );

  const feedback: FeedbackItem[] = [];

  if (wordCount >= 40) {
    feedback.push({
      tone: "good",
      text: `Great length — you spoke ${wordCount} words. Detailed answers sound more natural.`,
    });
  } else if (wordCount >= 15) {
    feedback.push({
      tone: "ok",
      text: `You spoke ${wordCount} words. Try to add more detail and aim for 40+ words.`,
    });
  } else {
    feedback.push({
      tone: "bad",
      text: "Your answer was very short. Expand with reasons, examples and details.",
    });
  }

  if (wordCount >= 8) {
    feedback.push({
      tone: wpm >= 95 && wpm <= 170 ? "good" : "ok",
      text:
        wpm >= 95 && wpm <= 170
          ? `Good pace at ${wpm} words per minute — that is a natural conversational speed.`
          : wpm < 95
            ? `Your pace was ${wpm} words per minute. Try to speak a little more fluently without long pauses.`
            : `Your pace was ${wpm} words per minute. Slow down slightly and pronounce words clearly.`,
    });
  }

  if (fillerCount === 0 && wordCount > 0) {
    feedback.push({
      tone: "good",
      text: "No filler words detected. Very clean speech!",
    });
  } else if (fillerCount <= 2) {
    feedback.push({
      tone: "ok",
      text: `Only ${fillerCount} filler word${fillerCount === 1 ? "" : "s"} like "um" or "you know" — keep it up.`,
    });
  } else {
    feedback.push({
      tone: "bad",
      text: `You used ${fillerCount} filler words. Pause silently instead of saying "um" or "uh".`,
    });
  }

  if (phrasesUsed.length > 0) {
    feedback.push({
      tone: phrasesMissed.length === 0 ? "good" : "ok",
      text:
        phrasesMissed.length === 0
          ? "You used all the suggested key phrases — excellent vocabulary work."
          : `Nice use of: ${phrasesUsed.join(", ")}. Try to also work in: ${phrasesMissed.join(", ")}.`,
    });
  } else {
    feedback.push({
      tone: "bad",
      text: `Try using these key phrases: ${prompt.keyPhrases.join(", ")}.`,
    });
  }

  return { score, wordCount, fillerCount, wpm, feedback, phrasesUsed, phrasesMissed };
}
