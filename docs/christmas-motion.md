# Evergreen opening and falling snow

At the requester’s latest direction, keep the approved care-first content, children’s photographs and donation narrative while restoring an evergreen header and hero. White primary text, gold campaign title/action and light supporting copy retain contrast. The repeated hero logo remains absent.

Hanging ornaments and their control have been removed. Twelve small decorative SVG snowflakes fall slowly behind the hero content through CSS transforms; mobile displays eight. There is no visible pause or control button, as explicitly requested. The layer is hidden from accessibility APIs and cannot intercept clicks or focus. IntersectionObserver and document visibility stop offscreen/hidden animation internally. Reduced-motion preferences display a static scattering of flakes. No animation library, timers, particle engine or canvas is used.

Browser tests verify actual transform changes, no controls, offscreen stopping and reduced-motion styling, alongside the existing localized branding, navigation and donation checks.

Production verification: desktop and mobile both returned the approved evergreen background (rgb 13, 65, 64), animated flake transforms changed over time, no motion control existed, and reduced motion disabled the animation. All images loaded before the final screenshots. There was no horizontal overflow. Local build, lint, typecheck, three unit tests and twelve browser tests passed. The detector returned only token-documentation advisories for color/type/radius values.
