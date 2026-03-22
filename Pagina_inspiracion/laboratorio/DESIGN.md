# Design System Document: Academic E-Portfolio "Ciencias de la Vida 2026"

## 1. Overview & Creative North Star: "The Digital Curator"
This design system rejects the "standard template" look of academic portals in favor of a high-end, editorial experience. The Creative North Star is **The Digital Curator**: a philosophy that treats student research not as a list of files, but as a prestigious gallery of intellectual discovery. 

To break the rigid grid, we employ **Intentional Asymmetry**. Large `display-lg` typography sits offset against organic, overlapping containers. We avoid a "boxed-in" feel by using expansive whitespace and structural depth created through tonal shifts rather than lines. The result is a sophisticated, "University-Press" aesthetic that feels both authoritative and contemporary.

---

## 2. Colors & Surface Philosophy
The palette transitions from the organic vitality of `primary` (Sage) to the scholarly depth of `secondary` (Biology Blue).

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning. Boundaries must be defined solely through background color shifts. Use `surface-container-low` for large background sections to allow `surface-container-lowest` (pure white) cards to "pop" naturally.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers of fine vellum.
*   **Base Layer:** `surface` (#f8fafb) for the global background.
*   **Section Layer:** `surface-container-low` (#f2f4f5) to group related content blocks.
*   **Content Layer:** `surface-container-lowest` (#ffffff) for primary cards and interaction areas.

### The "Glass & Gradient" Rule
To elevate "Ciencias de la Vida" beyond a flat UI, use **Glassmorphism** for the sidebar navigation. Apply a `surface` color at 70% opacity with a `backdrop-blur` of 20px. 
*   **Signature Textures:** Use a subtle linear gradient (Top-Left: `primary` to Bottom-Right: `primary-container`) for hero headers and main "View Project" CTAs to provide a biological "pulse" to the interface.

---

## 3. Typography: Editorial Authority
We pair **Manrope** (Display) with **Inter** (Body) to create a hierarchy that feels like a modern scientific journal.

*   **Display (Manrope):** Used for "Ciencias de la Vida 2026" branding and major chapter headings. The tight kerning and geometric builds convey precision.
*   **Body (Inter):** Optimized for high-legibility research abstracts. Use `body-md` for standard descriptions and `body-lg` for introductory "Executive Summaries."
*   **Hierarchy Note:** Always maintain a high contrast between `headline-lg` (2rem) and `body-md` (0.875rem). This "High-Scale" delta is the hallmark of premium editorial design.

---

## 4. Elevation & Depth: Tonal Layering
Traditional shadows are "dirty." We achieve lift through light and tone.

*   **The Layering Principle:** Place a card using `surface-container-lowest` on a section of `surface-container-low`. The 2% shift in brightness creates a "Ghost Lift" that is felt rather than seen.
*   **Ambient Shadows:** For floating elements (Modals/Hovering Cards), use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(25, 28, 29, 0.05)`. The color is a tinted version of `on-surface` (#191c1d), never pure black.
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke, use `outline-variant` (#c3c8be) at **15% opacity**. This creates a microscopic edge that guides the eye without "trapping" the content.

---

## 5. Components & Interaction Patterns

### Sidebar Navigation (Desktop)
A fixed, glassmorphic panel. Use `label-md` for nav items. The "Active" state should not be a box, but a subtle `primary` dot (5px) next to the text, using `primary-fixed` as a soft background highlight with a `full` (pill) radius.

### Academic Cards
*   **Rule:** Forbid divider lines within cards. 
*   **Structure:** Use `spacing-6` (2rem) as internal padding. Separate the "Abstract" from the "Metadata" using a vertical jump of `spacing-4` (1.4rem).
*   **Interaction:** On hover, the card should translate -4px on the Y-axis and shift from `surface-container-lowest` to a subtle gradient of `surface-container-lowest` to `primary-fixed-dim` (at 10% opacity).

### Media Action Chips (PDF, Image, Video)
*   **Styling:** Use `secondary-container` (#b3d1fd) for the background and `on-secondary-container` (#3c597f) for icons/text.
*   **Icons:** Use thin-stroke (1.5px) icons. PDFs are paired with `error` (Red) accents, Videos with `secondary` (Blue), and Images with `tertiary` (Teal).

### Buttons
*   **Primary:** Rounded `xl` (1.5rem). Background: `primary` (#486344). Text: `on-primary` (#ffffff).
*   **Tertiary:** No background. Text uses `secondary`. On hover, add a `surface-variant` background at 50% opacity.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use `spacing-16` (5.5rem) or `spacing-20` (7rem) between major sections to let the research "breathe."
*   **Do** use asymmetrical layouts (e.g., a 2-column grid where the left column is 33% and the right is 66%).
*   **Do** apply `md` (0.75rem) or `lg` (1rem) corner radius to all cards to maintain the "Organic" vibe.

### Don't:
*   **Don't** use 100% opaque black (#000000) for text. Use `on-surface` (#191c1d) to maintain the soft academic tone.
*   **Don't** use standard "Drop Shadows." If it looks like a default CSS shadow, it is too heavy.
*   **Don't** use dividers or horizontal rules. Use background color shifts (`surface-container-high`) to separate content blocks.
*   **Don't** crowd the sidebar. If there are more than 6 items, group them into sub-categories using `label-sm` in `outline` color.