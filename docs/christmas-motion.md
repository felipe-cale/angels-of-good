# Anjos do Bem Christmas identity and motion

The latest requester direction is an independent Anjos do Bem identity while retaining a clear Christmas theme. The warm-white opening uses a human headline, red Christmas campaign title, evergreen typography, gold giving action and authentic community photograph. The localized Christmas logo appears once, in the header. The former dark hero, duplicate large logo, five-photo strip and scattered snowflakes are retired. The institutional section uses the photograph of toys from the prior event.

## Motion thesis

Focal moment: three red/gold/green geometric Christmas ornaments hang above the hero photograph. CSS rotates three SVG groups; text, photographs and payment controls stay still. Mobile uses the same compact decoration after the primary action. No animation library, canvas, particle engine or timers were added.

A localized pause/resume button stops the nonessential loop. IntersectionObserver and document visibility pause animation offscreen or while the tab is hidden. A reduced-motion media query makes the ornaments static and hides the unnecessary motion control. There is no autoplay sound.

## Verification

Three unit tests and twelve Playwright tests passed locally, including the absence of a repeated hero logo, pause/resume, offscreen pause, reduced motion, localized artwork, mobile navigation and donation configuration gates. Desktop and mobile captures showed no horizontal page overflow. The production build, lint and type checks are recorded with the deployment.

Production checks verified zero repeated logo images in the hero, no horizontal overflow, actual changing SVG transform matrices during animation, working pause and the static reduced-motion state on both desktop and mobile. Updated screenshots were recaptured from the public deployment. The detector returned documentation advisories for palette/type/radius tokens; it did not certify visual quality.
