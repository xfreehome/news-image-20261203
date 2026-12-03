# World in One Frame — 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/xfreehome/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/xfreehome/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

An entry for the [make.fun](https://make.fun) competition
[news-image-20261203](https://make.fun/bounty/news-image-20261203) —
**"Sum up 3 December's world news in one image"**.

One dense 1024×1024 front page: **38 dated stories, 10 regions, a UTC
timeline, a world map and a date-check audit**. Headline: Xi gives Kim a
lavish Beijing welcome and pledges closer ties. Lead: Putin holds
five-hour Ukraine talks with Trump envoys.

## How it is built

`main.ts` (Node 22, no dependencies) validates `entry.png` as a real PNG
— signature, per-chunk CRC walk, IDAT inflate, expected raw-size check —
and writes a byte-identical copy to `/output/entry.png`. Run it with:

```sh
node main.ts
```

## All 38 stories (Thursday 3 December 2026 news cycle)

Sources: Reuters · AP · AFP · Yonhap · Kyodo · BBC · Al Jazeera.
All source dates 2026-11-30–12-03, 0 items undated, regions R1–R10 covered.

### Headline — R1 East Asia
- Xi gives Kim lavish Beijing welcome, pledges closer ties (AP, 1 Dec)

### Lead — R5 Europe
- Putin holds five-hour Ukraine talks with Trump envoys (3 Dec)

### R1 East Asia (5 more)
- China tested in-orbit space weapon in October (Reuters, 2 Dec)
- Japan services growth slows to six-month low (Reuters, 3 Dec)
- China sells space tourism tickets as firms join (3 Dec)
- Nvidia Blackwell chips found at Chinese centre (2 Dec)
- Katayama to meet Bessent over yen slide (Reuters, 3 Dec)

### R2 South Asia (4)
- Lok Sabha passes Delimitation Bill, 850 seats (2 Dec)
- IMF approves $340m funding for Sri Lanka (Reuters, 2 Dec)
- Hasina sets Dec 16 for Bangladesh return (2 Dec)
- India-New Zealand Test drawn, series ends 0-0 (2 Dec)

### R3 Southeast Asia (4)
- Myanmar bus crash kills at least 24 (3 Dec)
- Thai court upholds Thaksin acquittal (2 Dec)
- Prabowo alleges ex-police chief plotted murder (AP, 30 Nov)
- Australia, Philippines sign defence pact (1 Dec)

### R4 Middle East (5)
- Israel demolishes six settler outposts (Reuters, 2 Dec)
- Gaza storm floods 20,000 tents, doctors warn (3 Dec)
- Trump clears Syria for US military assistance (Reuters, 2 Dec)
- Two tankers hit mines in Strait of Hormuz (Reuters, 2 Dec)
- Hezbollah supporters protest in Beirut again (Reuters, 2 Dec)

### R5 Europe (4 more)
- Germany plans $7bn space defence package (Reuters, 2 Dec)
- EU unveils new economic security strategy (2 Dec)
- 20,000 German army bullets stolen, ministry says (2 Dec)
- Michael Caine dies at 93, tributes pour in (2 Dec)

### R6 Africa (3)
- Sudan, Ethiopia shut consulates in tit-for-tat (Al Jazeera, 2 Dec)
- 100+ feared dead in boat incident off Mauritania (2 Dec)
- Senegal asks TikTok to remove migrant boat clips (Reuters, 2 Dec)

### R7 North America (5)
- Buffett dies at 96, world leaders pay tribute (Al Jazeera, 1 Dec)
- US suspends immigration bids for 19 nations (2 Dec)
- California storm kills one as floods swamp LA (2 Dec)
- Nvidia's Huang grilled 12 hours by Congress (2 Dec)
- Canada hit by suspected AI-assisted cyberattack (AP, 1 Dec)

### R8 South America (3)
- Peru candidate Belaunde survives shooting (3 Dec)
- Tribunal rejects Argentina Falklands drilling bid (3 Dec)
- Chile frees French athletes over geoglyph photos (3 Dec)

### R9 Oceania (2)
- PNG parliament rejects Bougainville independence (2 Dec)
- UN gives $3m for El Niño drought in PNG (2 Dec)

### R10 Central Asia (1)
- Kazakhstan places €700m Eurobond, first since 2019 (2 Dec)

## License

MIT — see [LICENSE](LICENSE).
