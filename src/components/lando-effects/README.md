# Lando-inspired animation elements for STAR BY ORTEGA

These components are separated from the main homepage so they can be tested and inserted where needed.

## Main element: immersive video transition

Use this for the main Lando-style transition: a sticky section where a visual card expands into an immersive full-screen scene while the copy fades out and the final statement fades in.

```tsx
import { ImmersiveVideoTransition } from "@/components/lando-effects";

<ImmersiveVideoTransition
  eyebrow="Star immersive"
  title="A percepcao muda antes do primeiro clique."
  subtitle="Sites, dashboards e sistemas com movimento premium."
  mediaUrl="/videos/cortex-hero.mp4"
/>
```

If `mediaUrl` is not provided, the component uses a generated luxury beauty placeholder.

## Differentiated scroll

Use this for a slower editorial scroll section with sticky text on the left and large visual cards on the right.

```tsx
import { DifferentiatedScroll } from "@/components/lando-effects";

<DifferentiatedScroll />
```

## Scroll lock hint

Use this as a fixed side label similar to the Lando interaction hint.

```tsx
import { ScrollLockHint } from "@/components/lando-effects";

<ScrollLockHint />
```

## Notes

- No Lando assets are copied.
- The behavior is recreated with Framer Motion and STAR BY ORTEGA colors.
- The main visual vocabulary is: sticky sections, expanding media, fading copy, parallax cards, dark luxury UI, cyan/purple glow.

## Full list of separated effects

- `ImmersiveVideoTransition`: sticky immersive video/card expansion transition.
- `DifferentiatedScroll`: sticky editorial copy with right-side scroll cards.
- `HorizontalGalleryScroll`: vertical scroll controls a horizontal project reel.
- `SplitTextScrollReveal`: giant split headline moving in opposite directions.
- `DepthImageStack`: layered image/UI panels with scroll parallax depth.
- `MagneticHoverGrid`: hover-reactive cards with cursor-following light.
- `ScrollLockHint`: side hint inspired by lock/scroll interaction.

## CSS

Import the local CSS once wherever this kit is used:

```tsx
import "@/components/lando-effects/lando-effects.css";
```
