/**
 * A tiny language model. It counts which word follows which in some text, then
 * uses those counts to guess the next word.
 *
 * Real models learn billions of numbers instead of counting, and they look back
 * over thousands of words instead of two. The loop is the same: score every
 * possible next word, pick one, add it to the text, repeat.
 */
export interface Guess {
  word: string;
  probability: number;
}

export interface LanguageModel {
  vocabulary: string[];
  /** How many words (tokens) the model was trained on. */
  trainedOn: number;
  /** Chance of every word in the vocabulary coming next. Adds up to 1. */
  predict(context: string[], temperature?: number): Guess[];
}

type Counts = Map<string, number>;

// How much to trust two words of context, one word, and no context at all.
const WEIGHTS = { two: 0.55, one: 0.4, none: 0.05 };

export function tokenize(text: string): string[] {
  return text.match(/[\p{L}\p{N}]+(?:['’_-][\p{L}\p{N}]+)*|[.,?!:]/gu) ?? [];
}

const normalize = (word: string) => word.toLowerCase();

function add(table: Map<string, Counts>, key: string, word: string) {
  const counts = table.get(key) ?? new Map<string, number>();
  counts.set(word, (counts.get(word) ?? 0) + 1);
  table.set(key, counts);
}

function total(counts: Counts) {
  let sum = 0;
  for (const n of counts.values()) sum += n;
  return sum;
}

export function train(text: string): LanguageModel {
  const words = tokenize(text).map(normalize);
  if (words.length === 0) throw new Error('A model needs some text to learn from.');

  const none: Counts = new Map();
  const one = new Map<string, Counts>();
  const two = new Map<string, Counts>();

  words.forEach((word, i) => {
    none.set(word, (none.get(word) ?? 0) + 1);
    if (i >= 1) add(one, words[i - 1], word);
    if (i >= 2) add(two, `${words[i - 2]} ${words[i - 1]}`, word);
  });

  const vocabulary = [...none.keys()];

  return {
    vocabulary,
    trainedOn: words.length,
    predict(context, temperature = 1) {
      const [previous, last] = [context.at(-2), context.at(-1)].map(w => w && normalize(w));
      const sources = [
        { counts: previous && last ? two.get(`${previous} ${last}`) : undefined, weight: WEIGHTS.two },
        { counts: last ? one.get(last) : undefined, weight: WEIGHTS.one },
        { counts: none, weight: WEIGHTS.none },
      ].flatMap(({ counts, weight }) => (counts ? [{ counts, weight, sum: total(counts) }] : []));

      // Temperature reshapes the odds: below 1 favours the top guess, above 1 evens them out.
      const scores = vocabulary.map(word => {
        const score = sources.reduce((s, c) => s + (c.weight * (c.counts.get(word) ?? 0)) / c.sum, 0);
        return score ** (1 / temperature);
      });
      const sum = scores.reduce((a, b) => a + b, 0);

      return vocabulary
        .map((word, i) => ({ word, probability: scores[i] / sum }))
        .sort((a, b) => b.probability - a.probability);
    },
  };
}

/** Pick a word at random, where likelier words come up more often. */
export function sample(guesses: Guess[], random: () => number = Math.random): string {
  let left = random();
  for (const { word, probability } of guesses) {
    left -= probability;
    if (left < 0) return word;
  }
  return guesses[0].word;
}
