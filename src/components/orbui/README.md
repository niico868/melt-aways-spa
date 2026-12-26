# OrbUI Booking Card

From https://orbui.dev/components/booking-card (free, MIT, see LICENSE; source: github.com/designeraashish/orbui).

Changed for this site:

- Imports use `framer-motion` (already installed) instead of `motion`, and helpers live in `./lib`.
- `orbui.css` maps OrbUI's design tokens to the site's blush, burgundy and charcoal palette. OrbUI's own `globals.css` is not used because it replaces Tailwind's default colours.
- `booking-card.tsx`: 12-hour times, 30-minute steps, earlier/later week arrows, larger tap targets and custom labels.

`SalonTimeCard.tsx` (one folder up) feeds it the salon's live free times.
