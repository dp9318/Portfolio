# Personal Engineering Portfolio — Design Specification

**Project:** Portfolio Build — Learn What the Problem Needs  
**Document:** `DESIGN.md`  
**Version:** 2.9  
**Status:** Approved paper-and-pencil specification (V2.9 Magnetism, Photo Viewer, Typography & Browser Performance)  
**Date:** 12 December 2026

---

## 1. Design Direction

The portfolio is moving from the previous glassmorphism / 3D presentation to a **paper-and-pencil sketch aesthetic**.

The visual reference is supplied at:

`assets/reference/paper-pencil-sketch-reference.png`

The target feeling is a carefully composed engineering notebook or editorial sketchbook: warm textured paper, graphite linework, imperfect hand-drawn outlines, subtle pencil shading, and restrained crimson-red accents.

The design must remain professional and readable. It should feel intentionally hand-crafted, not childish, messy, or like a generic hand-drawn website template.

**Design north star:** keep the existing portfolio composition and make its surfaces feel like they were drawn and assembled on textured paper. The engineering work remains the subject.

## 2. Scope and Non-Negotiable Decisions

This is a **visual redesign, not a structural redesign**.

### 2.1 Remove completely

1. **All 3D / WebGL presentation**
   - Remove the persistent 3D background scene and all visible 3D geometry.
   - Remove the `HeroScene` mount from `src/App.tsx` and remove its scene container/styles.
   - Remove Three.js, React Three Fiber, Drei, and related type dependencies after confirming no remaining imports or usages.
   - Do not replace the 3D scene with another canvas, WebGL effect, animated 3D object, or video background.

2. **All glassmorphism**
   - No `backdrop-filter`, frosted glass, blur-based panels, translucent glass cards, glass sheen, specular glass borders, or floating translucent layers.
   - Cards, navigation, popovers, and modals must use solid, opaque paper-like surfaces.
   - Remove obsolete glass-specific CSS tokens and effects rather than leaving dormant glass styling behind.

3. **All themes except Carbon**
   - Carbon is the only theme and is permanently active by default.
   - Remove Royal, Cyber, Mocha, and Emerald presets and the ability to switch themes.
   - Remove the theme selector UI and theme-selection persistence from `localStorage`.
   - Do not show a Carbon selector or a one-option theme menu. The single theme should simply be the site's design system.
   - Keep one predictable root theme identifier if the current CSS architecture needs it, but it must always resolve to Carbon.

### 2.2 Approved V2.8 Structure & Preservation Rules

The following structural boundaries govern the V2.8 paper-and-pencil portfolio:

- React + TypeScript + Vite application architecture with zero-dependency client-side routing (`/` and `/projects`).
- Approved `App` home page section order:
  1. Navigation (sticky header with `DP` monogram; `"Dipankar"` label removed)
  2. Hero / Introduction (merged Hero + About with clean portrait photo)
  3. Selected Projects (2 horizontal left-to-right rows + `"see more"` button to `/projects`)
  4. Experience & Achievements (plus on-demand `"community and leadership"` reveal)
  5. Skills & Capabilities (static cards/tags, no Working Strengths)
  6. Education (Masters & Bachelors by default + `"load more"` schooling toggle)
  7. Contact (clipboard copy actions without Magnetic cursor pull)
  8. Footer
- Removed sections/elements: `Current Focus & Learning` section, `Working Strengths` subsection, `LeetCode` and `HackerRank` contact entries.
- Existing data-driven content approach, accessible modal behavior, and responsive breakpoints.
- Existing non-3D motion where restrained and subtle (`prefers-reduced-motion: reduce` respected). Do not add a new animation framework.

**Do not copy the reference site's content or unrelated layout.** Use `docs/paper-pencil-sketch-reference.png` and `src/assets/images/sketch/sample-card.png` for material, texture, and linework only.

## 3. Reference Interpretation

Study the reference screenshot for these visual characteristics:

- Warm off-white paper rather than a flat digital background.
- Fine paper grain and a lightly aged / natural paper tone.
- Graphite pencil drawings and low-contrast sketch illustrations.
- Uneven, hand-drawn card outlines rather than perfectly geometric UI borders.
- Slightly offset pencil shadows that make cards look drawn on paper.
- Restrained hand-lettered character while keeping all copy easy to read.
- A coherent monochrome pencil treatment with a small amount of accent color.

Do **not** copy the reference site's identity or structure. In particular, do not copy its travel content, mountain-page layout, card grid, navigation arrangement, icon rail, text, labels, or browser chrome. Do not use the whole screenshot as a live page background. It is a style reference, not a production asset.

Any added sketch illustration should be original, subtle, locally stored, and placed only where it does not alter the current layout or compete with content. A few contextual pencil accents are better than filling every empty space.

## 4. Carbon Palette Adapted for Paper

Carbon remains the only palette identity. The warm paper colors below are **surface/material neutrals**, not a second selectable theme.

| Role | Suggested value | Use |
|---|---:|---|
| Carbon / primary ink | `#2A2A2A` | Main text, strong outlines, icons, structural marks |
| Silver graphite | `#C0C0C0` | Secondary strokes, light sketch details, subdued dividers |
| Crimson accent | `#E10600` | Primary emphasis, active states, selected details, retained red glow |
| Paper background | `#F2F0E9` | Main page canvas |
| Paper surface | `#F8F6F0` | Cards, navigation, modal and other content surfaces |
| Highlight paper | `#FFFEFA` | Small raised surfaces or input interiors where needed |
| Secondary ink | `#4A4946` | Supporting body copy |
| Muted graphite | `#706D66` | Metadata and lower-priority copy |
| Pencil line | `#615D56` | Normal hand-drawn outlines |
| Light pencil line | `#B8B2A7` | Subtle separators and secondary sketch marks |

Suggested CSS custom properties (adapt names to the existing token system):

```css
:root,
[data-theme="carbon"] {
  color-scheme: light;

  --color-base: #2A2A2A;
  --color-secondary: #C0C0C0;
  --color-accent: #E10600;
  --color-accent-hover: #C90B05;

  --color-background: #F2F0E9;
  --color-surface: #F8F6F0;
  --color-surface-elevated: #FFFEFA;

  --color-text-primary: #2A2A2A;
  --color-text-secondary: #4A4946;
  --color-text-muted: #706D66;
  --color-text-inverse: #FFFFFF;

  --color-border: #8A857C;
  --color-border-strong: #615D56;
  --color-focus: #E10600;

  --paper-shadow: 2px 3px 0 rgba(42, 42, 42, 0.16),
                  0 7px 14px rgba(42, 42, 42, 0.07);
  --paper-shadow-hover: 3px 5px 0 rgba(42, 42, 42, 0.20),
                        0 9px 18px rgba(42, 42, 42, 0.10),
                        0 0 13px rgba(225, 6, 0, 0.16);
  --red-glow: 0 0 8px rgba(225, 6, 0, 0.24),
              0 0 18px rgba(225, 6, 0, 0.12);
}
```

The values are a coherent starting point, not permission to reduce contrast. Adjust individual tokens after checking actual foreground/background combinations. Normal text must target at least WCAG AA contrast (4.5:1); large text and meaningful UI graphics must meet applicable AA contrast requirements.

### Color behavior

- The overall page should be light paper with dark graphite text.
- Silver is a supporting pencil/metallic grey, not the default text color on paper.
- Red is the sole vivid accent. Do not introduce gold, cyan, pink, green, purple, or rainbow gradients.
- Red glow is a restrained interaction accent, not a permanent neon halo around every component.
- Avoid large red filled areas. Use red to guide attention, not dominate the page.

## 5. Paper Background and Texture

The whole page should read as a continuous sheet or drawing surface.

Requirements:

- Use a warm off-white paper base (`--color-background`).
- Add very subtle, fine grain using lightweight CSS gradients or a small local texture asset.
- Texture must remain low-contrast and must not interfere with text, screenshots, diagrams, or icons.
- Use a fixed or section-level texture layer only if it does not affect scrolling, hit-testing, rendering performance, or text selection.
- Keep the same page background treatment through the entire portfolio so sections still feel like one coherent document.
- Do not use a large photographic paper scan, a full-screen video, an animated particle layer, or a heavy filter.

A balanced pencil illustration layer sits in the outer desktop margins (`>= 1280px`) and **hides cleanly below `1280px`** so decorative rails never crowd or overlap the `1080px` content container on narrower screens.

Background motif rules (V2.8):

- Keep motifs muted enough that foreground text/cards remain clearly dominant, while clearly legible (`opacity` `0.24` at `1280px` and `0.30` at `1440px+`, crisp monoline pencil/red-pen strokes matching the paper/graphite aesthetic).
- Ground motifs strictly in Dipankar's (`dp9318`) real engineering projects—such as **RECALL** (SQLite canonical ledger, MCP nodes, vector retrieval links), **AQIconic** (Qt/QML + ESP32/Socket.IO telemetry waveforms/nodes), **AI Food Analyzer** (Ultralytics YOLO microscopy bounding/segmentation marks), and **Power BI / DAX** sales trend sketches—rather than generic blobs, stars, cosmic themes, or unreferenced technologies.

## 6. Pencil Borders and Shadows

**Every existing visible UI border should adopt the pencil-sketch treatment.** This includes, where currently present:

- Navigation and mobile menu boundaries.
- Project cards and modal/dialog boundaries.
- Experience and education entries.
- Skill groups and tags/chips that already have borders.
- Buttons, inputs, and other controls.
- Contact panels and bordered section details.
- Separators and horizontal rules.

### Border character

- Use graphite / pencil-grey lines, not perfect bright-white or glass-specular strokes.
- Introduce controlled imperfection: slightly uneven stroke weight, tiny corner irregularities, or a very slightly offset secondary stroke.
- Use irregular but restrained corner radii (for example, small non-identical values) instead of large, smooth pill-like rounding on rectangular surfaces.
- A second faint outline or pseudo-element may be offset by 1–2px and rotated by a fraction of a degree to suggest a second pencil pass.
- The imperfect effect must not distort the element's dimensions, hit area, alignment, or layout.
- Use a short, graphite-like offset shadow beneath the outline. Prefer a directional pencil shadow over the previous large glass elevation shadow.
- Keep linework delicate enough that dense sections do not become visually noisy.

### Implementation guidance

Prefer reusable CSS tokens and a shared border treatment. A combination of a subtle solid border, a pseudo-element with an irregular outline, and a small offset shadow is acceptable. Use SVG stroke/path assets only where they provide a clear advantage. Do not rasterize entire UI components to achieve this effect.

Do not apply random transforms to the actual card/button boxes. If slight rotation is used, apply it to a decorative outline layer only. The content box and layout geometry must stay fixed.

## 7. Red Glow — Preserve the Existing Accent

Retain the previous Carbon red glow character, adapted to the paper design.

Use it selectively for:

- Hovered project cards or other clearly interactive cards.
- Primary CTA hover/active states.
- Active navigation indication where appropriate.
- Selected controls and visible keyboard focus states.
- The project modal's active/interactive edges only if it improves clarity.

The glow should be a soft crimson aura close to the graphite outline. It must not look like a neon gaming interface. Default resting cards should primarily show graphite stroke and pencil shadow, not a strong red glow.

Keyboard focus must remain visible without relying on glow alone. Preserve a clear focus outline and sufficient contrast.

## 8. Typography

The entire application is standardized to **exactly 2 font families**:

1. **`Architects Daughter`** (`--font-sketch`) — Display headings, section titles, project titles, buttons, and restrained sketch accents.
2. **`Inter`** (`--font-sans`, with system sans-serif fallback) — Body copy, descriptions, metadata, tags, dates, and UI controls.

- Remove extra font families (`Caveat`, `Patrick Hand`) so only 2 font families are loaded and applied site-wide.
- Do not use the sketch font for long paragraphs, dense descriptions, or multi-line body copy.
- Preserve clear heading hierarchy, legible line lengths, and WCAG AA+ contrast across all viewports.

## 9. Component Appearance

### Navigation

- Sticky top bar (`position: sticky; top: 0; z-index: var(--z-sticky)`) on solid paper surface (`paper-card.webp`) with a hand-drawn lower graphite edge; ensure ancestors use `overflow-x: clip` (never `overflow-x: hidden`) so sticky behavior remains intact.
- Keep the `DP` monogram home link on the left and remove the `"Dipankar"` text label.
- Preserve links (`Projects`, `Experience`, `Skills`, `Education`, `Contact`) and responsive mobile drawer behavior (`Learning` removed).
- Route-aware anchor navigation: when on `/projects`, section links navigate cleanly back to `/` and scroll to the target section.

### Hero

- Keep the 2-column intro composition: left column with tagline, concise summary, and action buttons; right column with the hero portrait image.
- Strip all overlaid text, badges, captions, and extra sticker metadata from inside the hero image container—render only the portrait image cleanly inside its paper/pencil frame.

### Projects (Home Horizontal Preview & `/projects` Page)

- On `/`, display **2** selected projects in a **horizontal left-to-right split layout** (thumbnail on one side, details/tags/CTA on the other on tablet/desktop; stacked cleanly on narrow mobile), followed by a paper-styled `"see more"` button linking to `/projects`.
- On `/projects`, display the full set of projects with interactive detail inspection via `ProjectDetailModal`.
- Use opaque paper surfaces with pencil borders and a restrained graphite shadow; keep screenshots crisp and unfiltered.

### Experience, Skills, Education, and Contact

- **Experience & Leadership:** Show professional experience and achievements by default; reveal Community & Leadership lazily/conditionally behind a `"community and leadership"` button.
- **Skills & Capabilities:** Display the 3 defensible skill groups and the note `"Skills reflect current, defensible capabilities rather than every technology I've encountered."` with **zero hover effects** on skill cards, skill tags, or the skills note. Remove `Working Strengths`.
- **Education:** Render Masters and Bachelors by default with a `"load more"` toggle to show/hide schooling (`Class XII`, `Class X`); omit scores, percentages, CGPA, focus, and learnings fields.
- **Contact:** Remove `<Magnetic>` cursor pull; remove LeetCode and HackerRank. Provide click-to-copy buttons (matching the Discord copy pattern and feedback) for Email (`dipankarkumar626@gmail.com`), GitHub username (`dp9318`), LinkedIn profile URL, and Discord (`dp_9318`).

### Modal, dropdowns, and mobile menu

- Use solid paper surfaces; no translucent blur panels.
- Preserve keyboard behavior, focus management, dismissal behavior, and scroll containment.
- Keep the same interaction model and approximate dimensions.

### Buttons and fields

- Use graphite pencil outlines and a small offset paper shadow.
- Keep the current button hierarchy and dimensions.
- Maintain clearly distinguishable primary, secondary, disabled, hover, active, and focus states.
- Inputs must remain easy to identify against the paper background.

## 10. Motion and Interaction

The new visual identity should not become an animation showcase.

- **Magnetism & Selective Red Hover:** Clamped GPU-composited `<Magnetic>` pull (`0.06`–`0.14`, `2.5px`–`5px` max offset, no scale) is applied across header navigation controls, cards, buttons, and skill tags (excluding the static `.skills-note` disclaimer card and the plain `"Hi there!"` header text). The header keeps plain handwriting text `"Hi there!"` with no effects and standard nav hover underlines; `"View Details"` project CTAs and `.skill-tag` tiles turn crimson red (`--color-accent`) with white text on hover.
- **Project Photo Viewer:** Clicking any screenshot in the project detail modal opens a full-viewport zoomable photo viewer with zoom in/out (`100%`–`250%`), click-to-toggle zoom, panning, prev/next navigation, and `Escape` dismissal.
- **Browser Rendering Performance:** Use native compositor scrolling (no JS wheel hijacking) and single-octave lightweight SVG filters on primary cards only so Chrome, Brave, and Firefox remain smooth.
- Respect `prefers-reduced-motion: reduce` and retain normal scrolling and interaction.
- Keep native mobile scrolling and touch behavior reliable.

## 11. Layout and Responsive Behavior

- Preserve the `1080px` max-width container, consistent section spacing, and paper continuity across `/` and `/projects`.
- Use `overflow-x: clip` on `html`, `body`, and `.app-wrapper` so zero horizontal overflow occurs at `1440px`, `1280px`, `1024px`, `768px`, and `390px` without breaking `position: sticky` navigation.
- Hide left (and outer margin) decorative background motifs below `1280px` so they never crowd or collide with the `1080px` content column.
- Do not copy the reference screenshot's travel-card layout or introduce unapproved sidebars.

## 12. Accessibility and Performance

- Preserve semantic HTML, keyboard access, labels, alt text, and visible focus.
- Maintain sufficient contrast on the light paper surfaces.
- Do not encode status or important meaning by color alone.
- Make decorative pencil art `aria-hidden="true"` and non-interactive.
- Keep textures and decorative assets lightweight and local.
- Avoid costly full-page filters, large images, repeated SVG filter effects, or canvas rendering.
- Keep screenshots and informative images free from overlays that reduce clarity.

## 13. Design Tokens and CSS Discipline

Centralize paper, ink, graphite, pencil-shadow, red-accent, and focus tokens in the existing variable system. Remove obsolete theme-specific and glass-specific tokens once no longer referenced.

Do not create a second CSS architecture or rewrite all stylesheets. Reuse existing global and component stylesheets. Keep selectors explicit and scoped; avoid broad overrides that unexpectedly affect unrelated controls.

## 14. Explicit Anti-Patterns

Do not introduce:

- Three.js, WebGL, React Three Fiber, Drei, or any 3D scene.
- Glassmorphism, blur panels, translucent glass cards, or frosted navigation.
- Multiple color themes, theme switching, or a theme selector.
- Neon gamer aesthetics, glowing red outlines on every resting component, or rainbow gradients.
- Excessive hand-drawn decoration, messy scribbles, or sketch fonts for body copy.
- A full-page screenshot or stock photo as the background.
- New sidebars, page sections, navigation elements, or content-grid changes.
- New dependencies solely for texture, border distortion, illustration, or animation.

## 15. Acceptance Criteria

The redesign is accepted when:

1. The page has a clear, warm paper texture and a coherent pencil-sketch visual language.
2. Cards, controls, navigation boundaries, and existing visible borders use subtle, irregular graphite strokes with restrained pencil shadows.
3. The Carbon identity is the only available theme; no theme selector or theme persistence remains.
4. The red accent and its restrained hover/focus glow are retained.
5. No 3D/WebGL scene or glassmorphism treatment remains.
6. Exactly 2 fonts (`Architects Daughter` + `Inter`) are loaded and applied site-wide.
7. Navigation stays sticky with plain handwriting greeting `"Hi there!"` (no magnetic/hover effects on the brand text), hero image container shows no overlaid text/badges/captions, `Architects Daughter` is restricted to top-level section/hero headings (`h1`/`h2`), the hero motto line, and `"Hi there!"` while all card titles/subheadings (`h3`–`h6`) and content use `Inter`, `"View Details"` and `.skill-tag` tiles highlight red on hover while `.skills-note` has no magnetism, project modal screenshots open in a zoomable photo viewer, and Footer includes `"This is a vibe-coded site!"`.
8. Margin motifs reflect `dp9318` work cleanly (`0.24` opacity at `1280px`, `0.30` at `1440px+`) and hide below `1280px` with zero horizontal overflow at `1440px`, `1280px`, `1024px`, `768px`, and `390px`.
9. Reduced-motion and keyboard-focus (`:focus-visible`) behavior remain accessible.
10. `npm run build` passes, and all interactions (2-project horizontal preview + `/projects` page, modal, lazy leadership toggle, education schooling toggle, contact clipboard copies) are verified.

---

## 16. Design Principle

> **The website should make the work memorable, not the website itself.**

The paper-and-pencil treatment is a visual material change, not a reason to change the portfolio's structure or make its content harder to read.
