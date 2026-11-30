---
name: Anjos do Bem
description: A warm Christmas giving campaign grounded in authentic community photography.
colors:
  evergreen: "#0d4140"
  warm-white: "#fffdf7"
  gold: "#f3bf64"
  ink: "#174c49"
  mint: "#e0f0e8"
  divider: "#b8cec4"
  white: "#ffffff"
  muted-on-green: "#d3e8e0"
  field-border: "#a8bfb4"
  action-hover: "#ffda99"
  focus: "#d78735"
  footer: "#082f2e"
typography:
  display:
    fontFamily: "Bricolage, Arial, sans-serif"
    fontSize: "clamp(48px, 5.1vw, 76px)"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage, Arial, sans-serif"
    fontSize: "clamp(33px, 3.3vw, 47px)"
    fontWeight: 750
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Bricolage, Arial, sans-serif"
    fontSize: "clamp(25px, 2.3vw, 34px)"
    fontWeight: 650
    lineHeight: 1.2
  body:
    fontFamily: "Bricolage, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  action:
    fontFamily: "Bricolage, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 750
  navigation:
    fontFamily: "Bricolage, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
rounded:
  field: "8px"
  ribbon: "9px"
  gallery: "12px"
  panel: "16px"
  pill: "30px"
  circle: "50%"
spacing:
  compact: "8px"
  small: "12px"
  action-gap: "16px"
  mobile-gutter: "24px"
  panel-padding: "30px"
  desktop-gutter: "36px"
  section-mobile: "60px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "#133c35"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "15px 24px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  button-secondary:
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "13px 22px"
  donation-panel:
    backgroundColor: "{colors.warm-white}"
    textColor: "{colors.evergreen}"
    rounded: "{rounded.panel}"
    padding: "30px"
  amount-preset:
    textColor: "{colors.evergreen}"
    rounded: "{rounded.field}"
    padding: "12px 4px"
  amount-preset-selected:
    backgroundColor: "{colors.evergreen}"
    textColor: "{colors.white}"
---

# Design System: Anjos do Bem

## Overview

**Creative North Star: "A warm community Christmas"**

Anjos do Bem combines a warm-white campaign opening, evergreen type, red campaign title, warm gold actions, generous type and authentic event photographs to make giving personal and clear. The approved logo anchors the identity; the warmth comes from people and colour. San Pedro informs hierarchy and cohesion while Anjos do Bem retains its own identity and institutional facts.

The incumbent page uses broad photographic surfaces, strong section hierarchy and one focused giving panel. The community section pairs factual institutional copy with a real group photograph. The supplied logo also identifies the favicon.

**Key Characteristics:**
- Evergreen and warm white establish the main surface contrast.
- Gold marks primary actions and the campaign lead.
- Self-hosted Bricolage Grotesque carries the type hierarchy.
- Authentic photographs supply the principal visual evidence.
- Rounded controls and flat panels feel approachable.

## Colors

Deep evergreen, warm white and sunlit gold frame a softer mint gallery surface.

### Primary
- **Evergreen:** Giving section and selected donation amounts, with foreground on the light header, opening and controls.
- **Warm Gold:** Primary giving actions and the prominent introductory lead; the action-hover token lightens buttons on hover.

### Neutral
- **Warm White / Ink:** Main page and donation surfaces with dark, readable copy.
- **Mint:** Tonal background for the gallery section.
- **Divider / Field Border:** FAQ rules, institutional separators and donation control boundaries.
- **White / Muted on Green:** Strong headings and quieter supporting copy on evergreen.
- **Focus:** Shared keyboard focus outline.
- **Footer:** A deeper closing surface.

**The Clear Action Rule.** Gold is the primary-action colour; the selected amount remains evergreen so selection and continuation stay distinct.

## Typography

**Display Font:** Self-hosted Bricolage Grotesque, registered as Bricolage, with Arial and sans-serif fallbacks.
**Body Font:** The same family and fallback stack.

**Character:** One expressive grotesque supplies warm personality and strong, compact headings. Titles use tight tracking and balanced wrapping; prose retains generous line height.

### Hierarchy
- **Display:** The display token controls the campaign title. At the mobile breakpoint it becomes `clamp(39px, 7.5vw, 58px)` with line height `1.05`; at the narrowest breakpoint it settles at `39px`.
- **Headline:** The headline token controls section headings, with balanced wrapping and a usual lower margin of `25px`.
- **Lead:** The lead token controls the gold campaign statement, reducing to `25px` on mobile.
- **Body:** The body token reduces to `16px` on mobile. Institutional copy uses `18px/1.7`, then `17px`; the hero introduction uses `19px/1.6`, then `17px`.
- **Action / Navigation:** Actions reduce to `14px` on mobile. Small photo captions use `13px`.

**The One Family Rule.** Preserve Bricolage throughout display, prose, controls and navigation; use weight and scale to distinguish roles.

## Layout

The standard container is `1280px` wide including `36px` side padding. Header and hero align to a `1208px` inner width. Desktop hero copy sits beside a `260px` logo column, reducing to `210px` at `1050px`. At `800px` the hero becomes one column and the large secondary logo disappears; the header logo remains visible.

Institutional content and giving use two columns. The desktop gallery uses `2fr 1fr 1fr`, and the FAQ uses `1fr 1.2fr`. Section padding generally spans `80px` to `100px`. At `800px`, gutters become `24px`, institutional content, giving and FAQ stack with `32px` gaps, and section padding becomes `60px` or `65px`. The institutional photograph follows its copy on mobile.

The opening uses one natural-ratio community photograph with its previous-event caption. The gallery becomes two columns with the first photograph spanning both. Footer columns reduce from three to two and then one at `400px`.

The first viewport must preserve readable campaign title, purpose, primary action and recognizable header logo. Full navigation hides at `800px`; a dedicated `40px` Instagram target remains beside the language control. The footer keeps both Instagram and Facebook visible.

## Elevation & Depth

There are no box shadows in the shipped system. Section colour changes, image cropping, borders and warm-white panels supply depth. The brand appears once in the header. Hanging red, gold and green geometric ornaments provide the seasonal motion; a pause control and reduced-motion alternative are required.

**The Flat Surface Rule.** Use tonal contrast and boundaries for separation; preserve the flat treatment of panels and controls.

The hanging ornaments sway through CSS transforms and pause on visitor request, offscreen or in a hidden tab. Reduced motion makes the ornaments static. Smooth anchor scrolling yields to the same preference.

## Shapes

Controls use pill silhouettes. Amount choices and custom-amount frames share the field radius; the donation panel and institutional photograph share the panel radius. Gallery and ribbon images use their respective rounded tokens and clipped crops. Logo containers are circular. Ribbon images have a `3px` pale border; field boundaries and secondary actions use fine strokes.

## Components

### Buttons

Confident, rounded actions with a clear reading order. The primary action uses gold, dark text, an arrow and the primary padding token; its background lightens on hover. The secondary hero action is transparent with white text and a pale `1px` border; on hover it becomes white with evergreen text. Both reduce to `13px 18px` padding on mobile.

All links, buttons, selects, inputs and summaries receive a `3px` focus outline with `5px` offset. Disabled continuation uses opacity `.6` and a not-allowed cursor.

### Cards / Containers

The warm-white donation panel is the principal contained interface. Its padding reduces to `22px` on mobile and `18px` below `400px`. Preserve evergreen text and a flat surface. Photographs use `object-fit: cover` within rounded, clipped frames.

### Inputs / Fields

Four equal-width amount choices use transparent backgrounds, fine borders, bold text and the field radius. The pressed state inverts to evergreen and white. The custom amount sits in a bordered row with a currency prefix, `13px` horizontal padding and `23px` inherited amount size. Its input is transparent and borderless inside the frame. Errors use inline alerts and semantic invalid state. Donation availability and temporary recipient testing are stated visibly.

### Navigation

The warm-white header aligns the circular logo and wordmark with section links, Instagram, language selection and a gold giving action. Navigation hover turns gold. The compact giving action hides at `1050px`; full navigation hides at `800px`, leaving mobile Instagram and language controls. Footer social links sit alongside sharing and privacy controls.

### FAQ

Native disclosure rows use horizontal dividers, `20px` vertical padding and medium-weight summaries. Expanded answers use `16px` text with a `15px` top gap.

## Do's and Don'ts

### Do:
- **Do** retain the approved logo and authentic community photographs.
- **Do** keep the primary campaign action clear on evergreen and light surfaces.
- **Do** preserve readable title, purpose, action and header identity in the first viewport.
- **Do** retain visible mobile Instagram access and both footer social links.
- **Do** preserve visible keyboard focus and reduced-motion behaviour.

### Don't:
- **Don't** import another organisation's identity or institutional claims with its visual inspiration.
- **Don't** invent impact statistics or fabricate community evidence.
- **Don't** reintroduce a video player while video remains deferred; retain the direct Instagram link.
- **Don't** add shadows to the flat panel and control system.

## Christmas artwork and gallery refinement

The supplied English Christmas logo is the default for en/es; pt-BR uses the supplied Portuguese artwork. Both preserve transparency and have no white circular backing. Header and footer names follow the same language mapping. The English artwork supplies the default favicon.

The gallery uses three equal desktop columns with natural portrait image ratios, then one column below 560px. Each image has a localized descriptive caption. These images are distinct from the hero ribbon. The institutional photo also keeps its natural 4:3 ratio. The mobile ribbon hides its system scrollbar while retaining horizontal touch scrolling and snapping.

A visible mobile menu button discloses section links, closes after selection and supports Escape. Amount choices never wrap their text and use two columns below 560px. Focus is drawn around the complete currency-and-input frame. Header subtitle minimum size is 10px. The FAQ heading is sticky only on desktop.

## Distinctive Christmas opening

The current opening uses a warm-white header/hero, evergreen human headline, red campaign title, gold action and a real community photograph. The brand artwork appears once in the header. The former dark hero, repeated large logo, photographic ribbon and scattered snowflakes are retired. About uses the toy collection photograph, preserving prior-event provenance. Three hanging red/gold/green ornaments supply the Christmas motion beside the hero photo, with a compact mobile layout. A localized pause/resume control, offscreen/document-hidden pause and a static reduced-motion state are required. See docs/christmas-motion.md for the motion budget.

## Care-first donation narrative

The latest direction centers children and child–volunteer interaction, with warm cream (#fff7e9) and warm gallery paper (#f7ead8). The first image is a real volunteer–child moment, not a posed adult group. The sequence is invitation, photographic moments with children, verified institutional story, giving and FAQ. Image captions retain the prior Children’s Day context. Donation actions sit both in the opening and beside the photographs. The Christmas identity, localized logo and accessible ornaments remain. Do not invent hardship narratives, individual biographies, quotes, impact equivalents or totals.

## Latest approved opening treatment

The care-first content and image selection are retained. The header and hero return to evergreen (#0d4140), with white headline, gold campaign title and pale green supporting text. Decorative falling snow replaces the hanging ornaments. There is no visible motion control, by explicit user direction. The snow stays behind content, is noninteractive and hidden from accessibility APIs, and becomes static with reduced motion. Keep the single localized logo in the header.

The institutional section will present an archive photograph specifically identified by the requester as including Danuza, followed by a single volunteer group photo in the same section. The supplied Instagram screenshot is a reference only and must not be published. Children and care remain the opening and gallery focus. On mobile the institutional copy comes before the portrait and then the group image; on desktop the portrait sits beside the copy and the group photo spans the next row.
