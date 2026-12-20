# Design skills applied — v0.6.0 (2026-12-21)
Installed in ~/workspace/custom-skills/external/: jakubkrehel/skills (better-ui/layout/
typography/colors/motion/accessibility), nextlevelbuilder/ui-ux-pro-max-skill,
oil-oil/oil-ui (+oil-ux), pbakaus/impeccable, Leonxlnx/taste-skill,
anthropics/skills (frontend-design). Read as design guidance only.
Brief wins over generic defaults: Md's dark indigo/violet + cream + Fraunces/Inter kept.

## Audit findings fixed in v0.6.0
- impeccable craft floor: removed side-stripe border on category tiles, glyph chevron
  (now drawn CSS chevron), gradient washes (banner/button/auth hero now solid),
  themed selection/caret/scrollbar, spacing rhythm, states (disabled/hover/focus).
- anthropics frontend-design + taste-skill: removed italic accent word in login hero,
  all-caps eyebrow/pill labels -> sentence case, no decorative glow/gradient text.
- ui-ux-pro-max: class-tile colours darkened to >=4.5:1 white-text contrast
  (orange was 2.68:1, teal 3.35, red 3.91, pink 4.27), placeholder 4.45->6.28:1,
  touch targets >=44px (small buttons 40->44, link rows 48, nav 60), SVG nav icons
  (no glyph/emoji icons), one consistent 1.8 stroke.
- jakubkrehel better-*: concentric radii 20/14/10, hover only under (hover:hover),
  press scale .96 buttons/.98 tiles, 160ms ease-out transitions on state only,
  tabular numbers, text-wrap balance/pretty, skip-to-content link, forced-colors
  borders, reduced-motion kills transitions, image outline on logo.
- oil-ui/oil-ux: one visual north star (dark classified study desk), first screen is
  the task (login only signed-out; own class only returning), fewest decisions,
  controls name their action, errors/status near the field (role=status kept).
- better-layout/colors: one filled primary action per view (Sign in primary,
  Send code secondary).

## Not done / honest gaps
- No local browser in this VM, so no screenshot verification; verified by code,
  contrast maths, node --check on both inline scripts, and live HTML after deploy.
  Md phone check still needed.
- Bottom nav "Fees" still scrolls to MCQ card and "Progress" to content (pre-existing
  wiring, unchanged in this pass) — needs real Fees/Progress sections.
