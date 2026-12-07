# NYAN Design System — Cozy Academic Premium v1.0

## Purpose
A calm, bilingual TOEIC learning application, not a marketing landing page. Content accuracy, usable learning flows, and local account/data integrity outrank decoration.

## Selected inspirations
- [Mintlify](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md): reading column, clear hierarchy, restrained documentation surfaces.
- [Oura](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/oura/DESIGN.md): warm paper and generous reading rhythm.
- [Notion](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/notion/DESIGN.md): progressive disclosure and semantic pastel accents.
- [Linear](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/linear.app/DESIGN.md): quiet dark surfaces and subtle borders.
- [Starbucks](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/starbucks/DESIGN.md): distinct roles for green and reward accents.
- [Apple](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/apple/DESIGN.md): restrained visual hierarchy and clear touch targets.

Adapt principles only; no third-party marks, proprietary fonts or brand assets.

## Color and type
Preserve the active NYAN light palette (paper #f8f3ef, surface #fffdfa, ink #293b34, forest #2c654d) and existing dark theme. Use semantic CSS variables for new UI; do not hard-code light colors into shared components. Use forest for main actions; pastels for category distinction; reserve error/success colors for semantic feedback. Do not use color alone to signal correctness.
Use system/Arial sans for content; existing serif accents only for appropriate display titles. Body 16–18px, learning prose line-height 1.6–1.75; strong contrast for both languages. Keep English examples and Vietnamese translations distinct but equally readable.

## Components and layout
Spacing scale: 4, 8, 12, 16, 24, 32, 48px. Learning prose should remain readable at roughly 70–75 characters per line when possible. Buttons 8px, content cards 12–16px; avoid nested decorative cards, heavy shadows and gradients.
Vocabulary results: compact original meaning and examples, expandable detailed senses; dedicated study view opens senses by default in bilingual mode. Group senses by numbered rows with POS, collocation, example and translation. Retain provenance and status. Do not show Vietnamese meanings in English-only mode. Keep all existing save/study/speech controls.
Grammar: readable sections, visible local navigation, preserve anchors, exercises and explanations.
Mobile: 44px touch targets on core study actions, no overflow of text; respect existing responsive navigation.

## Motion, accessibility and data
Keep current motion.js: immediate route rendering, ~140–240ms transitions; respect reduced motion and quiet mode. No auto-show cat, no obstruction of answers; retain manual call/sleep. Maintain visible keyboard focus, semantic native controls, and labels. No new runtime libraries, no AI or payment dependencies. Preserve all IDs, local account storage, progress, and exam behavior. Test light/dark, widths 360/390/768/1024/1366, keyboard, login, offline/PWA and learning flows before claiming full UI acceptance.

## Implementation
V10.9 applies a scoped reading/layout pass; it is not a complete CSS refactor. Existing home, nav, account, animation and reward logic remain. Future changes should follow this file and audit before replacing working CSS.
