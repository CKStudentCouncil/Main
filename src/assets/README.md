# Image provenance

Every image the site ships, where it came from, and how it was made.

| File | Source | Processing |
| --- | --- | --- |
| `emblems/executive.webp` | The 81st council's emblem (`ExecutiveDepatment.jpg`, 1181 px, supplied by the council) | Cropped to the disc, outside made transparent, 192 px WebP (q88) |
| `emblems/legislative.webp` | 班代大會 seal (`StudentAssembly.png`, 1280 px, supplied by the council) | Disc mask (3 px inset to drop the white fringe), 192 px WebP |
| `emblems/judicial.webp` | 評議委員會 emblem (`JudicialCommittee.png`, 500 px, supplied by the council) | Already transparent outside the disc; 192 px WebP |
| `brand/logo-81.webp` | The 81st term's logo (`RoundCKSC81Logo.png`, supplied by the council) | 240 px WebP; header, footer, menu and admin login |
| `brand/redhouse-lines.webp` | The gold 紅樓 line drawing inside that logo | Gold lines keyed out to transparency, wordmark erased, 800 px WebP; ghosted on boards |
| `photos/redhouse-rain.webp`, `-860.webp` | 紅樓 after rain with its reflection, from the council's own photos, by 謝元睿 (80-2 deputy speaker); credited under the hero | Cropped to the left 73 % to remove a traffic cone; 1226 px and 860 px WebP |
| `photos/redhouse-arcade.webp`, `-860.webp` | 紅樓拱廊 by Yu tptw, Wikimedia Commons, CC BY-SA 4.0 | Rotated upright, cropped to a wide band, metadata removed; 1800 px and 860 px WebP. Credited under the photo on /org, as the licence requires |
| `../../public/og-image.jpg` | The `photos/redhouse-rain.webp` photo above, by 謝元睿 | A 1200×630 band holding the tower and the gable with the school emblem, JPEG q82; the image shown when a page is shared on social apps and chat |
| `../../public/favicon.png`, `apple-touch-icon.png` | The 81st logo | 64 px; 180 px on the logo purple `#775c7f` |

Each raster has a `.json` sidecar beside it recording its origin.

The logo and emblems change with the term. When the next term has its own logo, replace `brand/logo-81.webp`, `public/favicon.png` and `public/apple-touch-icon.png`, regenerate `brand/redhouse-lines.webp` if the drawing changes, and update the term colours listed in DESIGN.md. Replace `emblems/executive.webp` at the same size when a new executive emblem is designed.
