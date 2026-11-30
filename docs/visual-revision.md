# Visual revision and verification

Latest requester decision: defer the Instagram video. The direct supplied post remains linked in the desktop navigation, the mobile header and the footer; no unavailable player is shown. Anonymous official embed returned “link may be broken or post removed”. This is a provider restriction, not a promise of anonymous playback.

## Changes

- Unified evergreen header/hero, shorter campaign title block, visible first-viewport donation action, self-hosted licensed Bricolage Grotesque typography.
- Real community photograph beside institutional facts, consistent photographic gallery and clearer giving controls.
- Real favicon.ico and optimized PNG icon from the supplied logo. Production favicon returns HTTP 200 and image/vnd.microsoft.icon.
- Visible Instagram icon/link on desktop and mobile, and a direct Instagram link in the footer. Temporary NS66C recipient remains enabled by explicit requester instruction, with a visible payment destination warning.

## Checks

The production screenshots were captured in Portuguese at 1440px desktop and 390px mobile (iPhone emulation). Both have no horizontal page overflow. The Impeccable detector returned no findings. Lint, TypeScript and 3 unit tests passed. CI run 46340960119 passed build, lint, typecheck, unit tests and 6 Playwright tests covering desktop/mobile, localization, payment gating, favicon and social links. The follow-up mobile icon correction also passed CI run 46341237322.

Lighthouse mobile on the revised design: performance 74, accessibility 100, best practices 100, SEO 100. Performance remains below the SDD target; these scores are one synthetic run, not a WCAG certification or real-user metric. The prior scores in validation.md describe earlier versions.

## Impeccable review

The independent finishing review found one material issue: Instagram was too distant on mobile because it only appeared in the footer. The correction adds a 40px accessible Instagram control next to the mobile language selector. The independent verdict pass after production recapture scored the Instagram fix resolved, with no introduced visual regression; disposition: ship at that scored scope. The final design system is documented in DESIGN.md.
