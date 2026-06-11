# Ravan Design System (RDS)

This document defines the visual system for the Ravan / Agni website redesign.

The new design direction is a light, corporate-friendly enterprise SaaS interface. The website should feel trustworthy, structured, clear, and procurement-safe while still retaining Agni's Indian voice AI personality.

The goal is no longer cinematic drama. The goal is buyer confidence.

---

## 1. Design Personality

The website should feel:

- Enterprise-ready
- Clear and structured
- Calm, not theatrical
- Premium but not flashy
- Product-led, not demo-led
- Suitable for CX, BFSI, healthcare, logistics, recruitment, sales, support, and technical buyers

Avoid:

- Heavy black backgrounds
- Flame/glow-heavy visuals
- Overuse of orange
- Large cinematic sections with low information density
- “AI magic” styling without operational clarity
- Excessive blur, grain, flicker, scanline, or nightclub effects

The site should look like a serious voice AI operations platform, not a poster for an AI cult. A low bar, apparently, but here we are.

---

## 2. Color Palette

The project uses a light enterprise palette with restrained brand accents.

| Token             | Value     | Use Case                                |
| :---------------- | :-------- | :-------------------------------------- |
| `--bg`            | `#f7f8fb` | Main page background                    |
| `--surface`       | `#ffffff` | Cards, nav, panels                      |
| `--surface-soft`  | `#f3f5f9` | Muted section backgrounds               |
| `--surface-warm`  | `#fff7f2` | Subtle brand-tinted surfaces            |
| `--text`          | `#101828` | Primary headings and high-emphasis text |
| `--text-mid`      | `#475467` | Body copy and descriptions              |
| `--text-dim`      | `#667085` | Labels, captions, secondary metadata    |
| `--text-muted`    | `#98a2b3` | Disabled or very low-emphasis text      |
| `--border-soft`   | `#eaecf0` | Default borders                         |
| `--border-strong` | `#d0d5dd` | Stronger dividers and table borders     |
| `--accent`        | `#e8572a` | Primary brand action color              |
| `--accent-hover`  | `#c94820` | Button hover state                      |
| `--accent-soft`   | `#fff0e8` | Accent backgrounds and badges           |
| `--success`       | `#079455` | Success states                          |
| `--success-soft`  | `#ecfdf3` | Success badge background                |
| `--warning`       | `#dc6803` | Warning states                          |
| `--warning-soft`  | `#fffaeb` | Warning badge background                |
| `--danger`        | `#d92d20` | Error states                            |
| `--danger-soft`   | `#fef3f2` | Error badge background                  |

### Usage rules

Orange is an accent, not wallpaper.

Use `--accent` for:

- Primary CTA buttons
- Small active states
- Key highlights
- Important metrics
- Focus rings

Do not use orange for:

- Full-page backgrounds
- Every icon
- Every card border
- Large gradients everywhere
- Making the UI look like it is permanently on fire, which is thematically cute but not very enterprise.

---

## 3. Typography

Use a clean two-font system.

| Token    | Font Family                                                                             | Use                                     |
| :------- | :-------------------------------------------------------------------------------------- | :-------------------------------------- |
| `--sans` | `Inter`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `sans-serif` | Primary UI, headings, body              |
| `--mono` | `"SFMono-Regular"`, `Consolas`, `"Liberation Mono"`, monospace                          | Metrics, API labels, technical metadata |

Remove the dependency on dramatic serif headings for the main corporate redesign.

Serif italics may be used sparingly in brand moments, but not as the default heading personality.

### Font sizes

| Token          | Rem                        | Pixel       |
| :------------- | :------------------------- | :---------- |
| `--fs-xs`      | `0.75rem`                  | 12px        |
| `--fs-sm`      | `0.875rem`                 | 14px        |
| `--fs-base`    | `1rem`                     | 16px        |
| `--fs-md`      | `1.125rem`                 | 18px        |
| `--fs-lg`      | `1.25rem`                  | 20px        |
| `--fs-xl`      | `1.5rem`                   | 24px        |
| `--fs-2xl`     | `2rem`                     | 32px        |
| `--fs-3xl`     | `2.75rem`                  | 44px        |
| `--fs-display` | `clamp(3rem, 6vw, 5.5rem)` | 48px - 88px |

### Type rules

- Headings should be confident and readable.
- Body text should be practical, not poetic.
- Labels should be clear and businesslike.
- Metrics should be easy to scan.
- Avoid tiny low-contrast text. Enterprise buyers are not decoding treasure maps.

---

## 4. Spacing Scale

The spacing scale remains based on 4px increments.

| Token        | Rem       | Pixel |
| :----------- | :-------- | :---- |
| `--space-1`  | `0.25rem` | 4px   |
| `--space-2`  | `0.5rem`  | 8px   |
| `--space-3`  | `0.75rem` | 12px  |
| `--space-4`  | `1rem`    | 16px  |
| `--space-5`  | `1.25rem` | 20px  |
| `--space-6`  | `1.5rem`  | 24px  |
| `--space-8`  | `2rem`    | 32px  |
| `--space-10` | `2.5rem`  | 40px  |
| `--space-12` | `3rem`    | 48px  |
| `--space-16` | `4rem`    | 64px  |
| `--space-20` | `5rem`    | 80px  |
| `--space-24` | `6rem`    | 96px  |

---

## 5. Layout & Containers

| Token                  | Value                            |
| :--------------------- | :------------------------------- |
| `--nav-height`         | `72px`                           |
| `--container-max`      | `1200px`                         |
| `--container-wide`     | `1360px`                         |
| `--section-padding`    | `var(--space-20) var(--space-6)` |
| `--section-padding-lg` | `var(--space-24) var(--space-8)` |

### Layout principles

- Use white or soft-grey sections.
- Use cards to group product capabilities.
- Use consistent max-width containers.
- Use fewer full-width dramatic sections.
- Prefer structured enterprise blocks: grids, tables, dashboards, workflows, proof panels.

---

## 6. Cards & Panels

| Token         | Value                                | Use                               |
| :------------ | :----------------------------------- | :-------------------------------- |
| `--radius-sm` | `0.5rem`                             | Small badges, inputs              |
| `--radius-md` | `0.75rem`                            | Buttons, small cards              |
| `--radius-lg` | `1rem`                               | Standard cards                    |
| `--radius-xl` | `1.5rem`                             | Hero panels, major feature blocks |
| `--shadow-sm` | `0 1px 2px rgba(16, 24, 40, 0.05)`   | Subtle card lift                  |
| `--shadow-md` | `0 8px 24px rgba(16, 24, 40, 0.08)`  | Feature panels                    |
| `--shadow-lg` | `0 20px 48px rgba(16, 24, 40, 0.12)` | Hero dashboard mockups            |

### Card rules

Default card:

```css
.card {
  background: var(--surface);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}
```
