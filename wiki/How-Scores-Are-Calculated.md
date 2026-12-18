# How Scores Are Calculated

## Overall band

The overall band is the average of the four skill bands, rounded to the nearest half band:

| Average ends in | Rounded to | Example |
| --- | --- | --- |
| .0 | same band | 6.0 → 6.0 |
| .125 | down to .0 | 6.125 → 6.0 |
| .25 | up to .5 | 6.25 → 6.5 |
| .375 | up to .5 | 6.375 → 6.5 |
| .5 | same band | 6.5 → 6.5 |
| .625 | down to .5 | 6.625 → 6.5 |
| .75 | up to the next whole band | 6.75 → 7.0 |
| .875 | up to the next whole band | 6.875 → 7.0 |

## Listening and Reading conversion

Each test has 40 questions, one mark each. The band comes from the score bands IELTS publishes for practice materials:

| Band | Listening | Academic Reading | General Training Reading |
| --- | --- | --- | --- |
| 9.0 | 39–40 | 39–40 | 40 |
| 8.5 | 37–38 | 37–38 | 39 |
| 8.0 | 35–36 | 35–36 | 37–38 |
| 7.5 | 32–34 | 33–34 | 36 |
| 7.0 | 30–31 | 30–32 | 34–35 |
| 6.5 | 26–29 | 27–29 | 32–33 |
| 6.0 | 23–25 | 23–26 | 30–31 |
| 5.5 | 18–22 | 19–22 | 27–29 |
| 5.0 | 16–17 | 15–18 | 23–26 |
| 4.5 | 13–15 | 13–14 | 19–22 |
| 4.0 | 10–12 | 10–12 | 15–18 |
| 3.5 | 8–9 | 8–9 | 12–14 |
| 3.0 | 6–7 | 6–7 | 9–11 |
| 2.5 | 4–5 | 4–5 | 6–8 |
| 2.0\* | 3 | 3 | 4–5 |
| 1.5\* | 2 | 2 | 2–3 |
| 1.0\* | 1 | 1 | 1 |
| 0 | 0 | 0 | 0 |

\* Scores below band 2.5 are not published, so these rows are approximations.

The exact boundaries can shift slightly between test versions, so treat the result as an estimate.

## Band descriptors

| Band | Descriptor |
| --- | --- |
| 9 | Expert user |
| 8 | Very good user |
| 7 | Good user |
| 6 | Competent user |
| 5 | Modest user |
| 4 | Limited user |
| 3 | Extremely limited user |
| 2 | Intermittent user |
| 1 | Non-user |
| 0 | Did not attempt the test |

A half band uses the descriptor of the whole band below it (6.5 → *Competent user*).

The scoring logic lives in [`src/lib/ielts.ts`](https://github.com/aldirafa/ieltscalc/blob/main/src/lib/ielts.ts) and is covered by unit tests in `src/lib/ielts.test.ts`.
