# CDL practice quiz

A short practice quiz for Devin, who is studying for a Colorado Class A CDL. It covers **Section 2, Driving Safely** (general knowledge) from the Colorado CDL manual. That section follows the FMCSA model CDL manual.

It is one page. There is no account, no install, and no build step. Open `site/index.html` in a browser. It is meant for a phone, and it also works on a tablet or a Windows PC.

You get one question at a time, big answer buttons, and a short explanation right after you tap. At the end you see your score. Your best score is remembered on that phone or computer.

## Add a question

Open `site/questions.js`. Copy one question block, paste it just before the closing `];`, and fill it in. Save the file and refresh the page.

The `answer` line has to match one of the `choices` word for word. `section` is the manual section number, like `"2.6.1"`.

```js
{
  question: "Your question here?",
  choices: [
    "The right answer",
    "A wrong answer",
    "Another wrong answer",
    "One more wrong answer"
  ],
  answer: "The right answer",
  explanation: "Say why, in a sentence or two.",
  section: "2.6.1"
}
```

The quiz shuffles the questions, and the answer buttons, each time you start or tap Restart.

## Putting it on the web later

`wrangler.jsonc` is set up so this folder can be published as a Cloudflare Worker that only serves the files in `site`. Nothing in this project deploys itself.

## Disclaimer

This is a study aid. It is not the official Colorado CDL manual, not the DMV, and not the real test. The real general knowledge test is longer. Read the current Colorado CDL manual, and trust that over this quiz if anything disagrees. Rules and wording can change.
