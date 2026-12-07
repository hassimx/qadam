# Qadam

*Qadam* means "step" in Kazakh.

Lists of olympiads and hackathons are usually long, scattered across sites, and assume you already know where to start. Qadam asks three things — your grade, your country and what you like — and lays out the year month by month: what fits you, when it happens and how to begin.

It is made for school girls in Central Asia, but works for anyone.

## Run it

It is a static site with no build step:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Data

Everything lives in `data/opportunities.js`. Each entry has the grades and countries it is open to, the months it usually happens and an official link. Dates shift a little every year, so the site always points to the official page.
