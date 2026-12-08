# Qadam

*Qadam* means "step" in Kazakh.

Lists of olympiads and hackathons are usually long, scattered across sites, and assume you already know where to start. Qadam asks three things — your grade, your country and what you like — and lays out the year month by month: what fits you, when it happens and how to begin.

It is made for school girls in Central Asia, but works for anyone.

Live: https://hassimx.github.io/qadam/

## What it does

- Three choices in one sentence: grade, country, interest.
- A path of twelve month-stones from now; bigger stones mean more happening that month. Tap one to jump there.
- Every entry opens into what it is, when it happens and four steps to start.
- Add one reminder, or the whole year, to Google Calendar, Apple Calendar or Outlook (.ics).
- Mark what you're doing; it's remembered in your browser.
- Copy a link to your plan to send to a friend or a teacher.
- English and Russian.

## Run it

It is a static site with no build step:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

Tests (Node 18+):

```
npm test
```

## Data

Everything lives in `data/opportunities.js`. Each entry has the grades and countries it is open to, the months it usually happens and an official link. Dates shift a little every year, so the site always points to the official page.
