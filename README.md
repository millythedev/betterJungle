# Better Jungle

my league of legends jungle tool. it has my favorite jungle champs with their builds, runes, counters and tips, plus an item calculator so you can see how your stats change by level and what you buy. i made it because the live apps like blitz eat up way too much cpu while i'm in game.

## Website

[Better Jungle](https://millythedev.github.io/betterJungle/)

## Features

- 6 champs right now: Viego, Nunu & Willump, Gwen, Hecarim, Kindred and Rengar
- multiple item builds per champ split up by game phase
- rune pages, counters and tips for each champ
- level slider (1-18) that updates base stats
- inventory where you can add items and see the stat changes
- pick your lane opponent to highlight items that counter them

## Adding a Champion

all the champ info lives in `src/data/championsData.ts`. copy one of the entries, change the stats, abilities and builds, and it shows up on the home page automatically.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Framer Motion
- images from Riot's Data Dragon CDN

## Running Locally

```sh
git clone https://github.com/millythedev/betterJungle.git
cd betterJungle
npm install
npm run dev
```

## Deployment

pushing to master runs the GitHub Actions workflow which builds the site and deploys it to GitHub Pages
