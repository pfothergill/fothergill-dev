import { describe, expect, it } from 'vitest';
import { sample, tokenize, train } from './language-model';

const text = 'the cat sat. the cat ran. the dog sat.';

describe('tokenize', () => {
  it('splits punctuation from words and keeps apostrophes and hyphens inside them', () => {
    expect(tokenize("It's a plain-language test, really.")).toEqual([
      "It's", 'a', 'plain-language', 'test', ',', 'really', '.',
    ]);
  });
});

describe('predict', () => {
  const model = train(text);
  const chance = (context: string[], word: string, temperature?: number) =>
    model.predict(context, temperature).find(guess => guess.word === word)!.probability;

  it('adds up to 1, whatever the context or temperature', () => {
    for (const context of [[], ['the'], ['the', 'cat'], ['never', 'seen']]) {
      for (const temperature of [0.2, 1, 2]) {
        const sum = model.predict(context, temperature).reduce((s, g) => s + g.probability, 0);
        expect(sum).toBeCloseTo(1);
      }
    }
  });

  it('prefers the word it saw most often', () => {
    expect(model.predict(['the'])[0].word).toBe('cat');
  });

  it('uses two words of context when it has them', () => {
    // "sat" follows "dog" every time, but "cat" only half the time.
    expect(chance(['the', 'dog'], 'sat')).toBeGreaterThan(chance(['the', 'cat'], 'sat'));
  });

  it('ignores capital letters', () => {
    expect(model.predict(['THE'])).toEqual(model.predict(['the']));
  });

  it('plays it safer at a low temperature', () => {
    expect(chance(['the'], 'cat', 0.2)).toBeGreaterThan(chance(['the'], 'cat', 1));
    expect(chance(['the'], 'cat', 2)).toBeLessThan(chance(['the'], 'cat', 1));
  });
});

it('refuses to train on nothing', () => {
  expect(() => train('   ')).toThrow();
});

it('samples in proportion to the odds', () => {
  const guesses = [
    { word: 'a', probability: 0.7 },
    { word: 'b', probability: 0.3 },
  ];
  expect(sample(guesses, () => 0.69)).toBe('a');
  expect(sample(guesses, () => 0.71)).toBe('b');
});
