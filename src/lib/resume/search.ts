import index from "@/data/resume-index.json";
import { embed } from "./embed";
import type { Passage } from "./passages";

/** `vectors` has one vector per line of the passage, so each achievement in a job can match on its own. */
type IndexedPassage = Passage & { vectors: number[][] };
export type SearchResult = Passage & { score: number };

const entries = index as IndexedPassage[];
const dot = (a: number[], b: number[]) => a.reduce((sum, v, i) => sum + v * b[i], 0);

/**
 * Hybrid search. The embedding model matches meaning ("study" finds "Bachelor of Science") but not names
 * ("Pioneer Logics", "AWS"), so a keyword score is added. Rare words count more than common ones.
 */
const KEYWORD_WEIGHT = 0.3;

const STOP_WORDS = new Set(
  (
    "a an and any are about at be been can could did do does for from had has have he her him his how i in into is it " +
    "its me my of on or she so tell than that the their them there they this to was were what when where which who " +
    "why will with would you your faisal jawad work worked working experience experienced use used using know knows"
  ).split(" "),
);
/** Words a visitor uses that the résumé or website phrases differently. */
const SYNONYMS: Record<string, string> = {
  now: "present",
  current: "present",
  currently: "present",
  today: "present",
  problems: "problem",
  challenge: "problem",
  challenges: "problem",
};

const words = (text: string) =>
  new Set(
    (text.toLowerCase().match(/[a-z0-9][a-z0-9.+#/-]*/g) ?? [])
      .map((w) => w.replace(/[./-]+$/, ""))
      .map((w) => SYNONYMS[w] ?? w)
      .filter((w) => w.length > 1 && !STOP_WORDS.has(w)),
  );

const passageWords = entries.map((p) => words(`${p.section} ${p.text}`));
const idf = (word: string) => {
  const count = passageWords.filter((set) => set.has(word)).length;
  return count === 0 ? 0 : Math.log((entries.length + 1) / count);
};

/**
 * Recommendations are long and full of praise, so by meaning they match almost any question about Faisal. They are
 * only used when the question is about them: it uses one of these words or names a recommender. At most
 * MAX_RECOMMENDATIONS are sent, to leave room for facts and stay inside Groq's tokens-per-minute limit.
 */
const MAX_RECOMMENDATIONS = 3;
/** The list of recommenders (id "recommendations") and each recommendation ("recommendation-1", ...). */
const isRecommendation = (p: Passage) => p.id.startsWith("recommendation");
const RECOMMENDATION_WORDS = new Set(
  (
    "recommend recommends recommended recommendation recommendations say says said think thinks opinion opinions " +
    "review reviews feedback testimonial testimonials reference references endorse endorsement colleague colleagues " +
    "teammate teammates coworker coworkers peers people manager managers managed client clients"
  ).split(" "),
);
const RECOMMENDER_NAMES = new Set(
  entries.flatMap((p) => p.section.match(/written by ([^,]+),/)?.[1].toLowerCase().split(/\s+/) ?? []),
);
const asksAboutRecommendations = (terms: Set<string>) =>
  [...terms].some((w) => RECOMMENDATION_WORDS.has(w) || RECOMMENDER_NAMES.has(w));

/** Returns the passages closest to the question, best first, plus those marked `always`. */
export async function searchResume(question: string, limit = 8): Promise<SearchResult[]> {
  const query = await embed(question);
  const questionWords = words(question);
  const terms = [...questionWords].map((word) => ({ word, weight: idf(word) })).filter((t) => t.weight > 0);
  const total = terms.reduce((sum, t) => sum + t.weight, 0);

  const ranked = entries
    .map(({ vectors, ...passage }, i) => {
      const meaning = Math.max(...vectors.map((v) => dot(query, v)));
      const matched = terms.reduce((sum, t) => (passageWords[i].has(t.word) ? sum + t.weight : sum), 0);
      const keyword = total > 0 ? matched / total : 0;
      return { ...passage, score: meaning + KEYWORD_WEIGHT * keyword };
    })
    .sort((a, b) => b.score - a.score);

  // The list of recommenders ("recommendations") and the best few recommendations, only if the question asks.
  const wanted = asksAboutRecommendations(questionWords);
  const best = ranked.filter((p) => p.id.startsWith("recommendation-")).slice(0, MAX_RECOMMENDATIONS);
  const keep = (p: SearchResult) => !isRecommendation(p) || (wanted && (p.id === "recommendations" || best.includes(p)));

  return [...ranked.filter((p) => p.always), ...ranked.filter((p) => !p.always && keep(p)).slice(0, limit)];
}
