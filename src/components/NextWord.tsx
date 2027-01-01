'use client';

import { useMemo, useState } from 'react';
import { sample, tokenize, train } from '@/lib/language-model';

const SHOWN = 5;
const MAX_WORDS = 60;
const COLORS = ['var(--base-a)', 'var(--base-c)', 'var(--base-g)', 'var(--base-t)'];

interface NextWordProps {
  /** What the model learns from. */
  text: string;
  /** The words it starts with. */
  start?: string;
}

/** A small language model the reader can run. Usable in any post as <NextWord />. */
export default function NextWord({ text, start = 'You can' }: NextWordProps) {
  const model = useMemo(() => train(text), [text]);
  const [words, setWords] = useState(() => tokenize(start));
  const [temperature, setTemperature] = useState(1);

  const guesses = model.predict(words, temperature);
  const full = words.length >= MAX_WORDS;
  const add = (word: string) => setWords(current => [...current, word]);

  return (
    <div className="not-prose rounded-xl border border-line bg-panel">
      <div className="border-b border-line p-5 sm:p-7">
        <p
          className="flex min-h-24 flex-wrap content-start gap-x-1.5 gap-y-2 text-xl sm:text-2xl"
          aria-live="polite"
          data-testid="sentence"
        >
          {words.map((word, i) => (
            <span
              key={i}
              className="rounded px-1.5 leading-snug"
              style={{
                color: COLORS[i % 4],
                background: `color-mix(in oklab, ${COLORS[i % 4]} 11%, transparent)`,
              }}
            >
              {word}
            </span>
          ))}
        </p>
      </div>

      <div className="grid gap-7 p-5 sm:p-7 md:grid-cols-[1fr_15rem] md:gap-10">
        <div>
          <p className="font-bold">What comes next? Pick a word.</p>
          <ul className="mt-3 space-y-1">
            {guesses.slice(0, SHOWN).map(({ word, probability }) => (
              <li key={word}>
                <button
                  onClick={() => add(word)}
                  disabled={full}
                  className="group grid w-full grid-cols-[7.5rem_1fr_3rem] items-center gap-3 rounded py-1.5 text-left disabled:opacity-50"
                >
                  <span className="truncate group-enabled:group-hover:underline">{word}</span>
                  <span className="h-3 rounded-sm bg-line/50" aria-hidden>
                    <span
                      className="bar block h-full rounded-sm bg-ink"
                      style={{ width: `${probability * 100}%` }}
                    />
                  </span>
                  <span className="text-right text-base text-muted tabular-nums">
                    {probability < 0.01 ? '<1' : Math.round(probability * 100)}%
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <label className="block">
            <span className="flex justify-between font-bold">
              Temperature
              <span className="font-normal text-muted tabular-nums">{temperature.toFixed(1)}</span>
            </span>
            <input
              type="range"
              min={0.2}
              max={2}
              step={0.1}
              value={temperature}
              onChange={event => setTemperature(Number(event.target.value))}
              className="mt-2 w-full accent-ink"
            />
            <span className="block text-base leading-snug text-muted">
              Low plays it safe. High takes risks.
            </span>
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => add(sample(guesses))}
              disabled={full}
              className="rounded-md bg-ink px-4 py-2 font-bold text-page disabled:opacity-50"
            >
              Let it pick
            </button>
            <button
              onClick={() => setWords(tokenize(start))}
              className="rounded-md border border-line px-4 py-2 font-bold hover:border-ink"
            >
              Start over
            </button>
          </div>
        </div>
      </div>

      <p className="border-t border-line px-5 py-4 text-base text-muted sm:px-7">
        It counted which words follow which in {model.trainedOn.toLocaleString('en-US')} words and
        punctuation marks from my blog posts, here in your browser. Large models learn far richer
        patterns, but they also write one piece at a time.
      </p>
    </div>
  );
}
