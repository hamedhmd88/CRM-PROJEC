# Materials, geometry and iconography

## Geometry

| Token | Proposed value | Use |
|---|---|---|
| `radius.sm` | 4px | Small labels and controls |
| `radius.md` | 8px | Standard controls and menus |
| `radius.lg` | 12px | Cards and panels |
| `radius.xl` | 16px | Dialogs and prominent surfaces |
| `radius.full` | 9999px | Pills and circular indicators |
| `border.width.thin` | 1px | Structural borders and dividers |
| `border.width.strong` | 2px | Emphasis and focus |

Nested radii should follow the outer radius less the inset where practical. Avatars and circular icon controls may use full radius. Use theme border roles from [tokens and themes](tokens-and-themes.md). Decorative glow cannot replace focus.

## Elevation

| Token | Light profile | Dark profile |
|---|---|---|
| `shadow.none` | none | none |
| `shadow.raised` | 0 1px 3px #0F172A1A | 0 1px 3px #00000040 |
| `shadow.floating` | 0 4px 12px #0F172A24 | 0 4px 12px #00000066 |
| `shadow.modal` | 0 12px 32px #0F172A33 | 0 12px 32px #00000080 |

Flat data uses none. Raised cards use a border and raised shadow. Floating surfaces use floating shadow. Dialogs use modal shadow with a backdrop. Critical feedback uses the appropriate surface and status border. Dark hierarchy also relies on lighter surfaces and visible boundaries.

| Token | Value | Layer |
|---|---:|---|
| `layer.base` | 0 | base |
| `layer.sticky` | 10 | sticky |
| `layer.navigation` | 20 | navigation |
| `layer.dropdown` | 30 | dropdown |
| `layer.popover` | 40 | popover |
| `layer.drawer` | 50 | drawer |
| `layer.dialog` | 60 | dialog |
| `layer.nested` | 70 | nested |
| `layer.command` | 80 | command |
| `layer.toast` | 90 | toast |
| `layer.blocking` | 100 | blocking |
| `layer.tooltip` | 110 | tooltip |

These are logical layer bands. Use a shared overlay host and explicit nesting order. Tooltips belong to their owning overlay and cannot escape its focus boundary. Toasts must remain below critical blocking interfaces. Portals inherit the resolved theme. Transforms and backdrop filters create stacking contexts, so verify ownership and focus before changing layer values.

## Material profiles

| Profile | Light | Dark | Use and limits |
|---|---|---|---|
| Solid | white or surface.default | surface.default | Tables, forms, finance, permissions and audit. No blur. |
| Elevated | surface.elevated, 1px default border | surface.elevated, 1px strong boundary as needed | Cards and panels, raised shadow. |
| Frosted | white tint 92%, blur 12px | navy #0F172A tint 92%, blur 12px | Select navigation, dialogs, drawers, command and toast. Solid fallback required. |
| Glass | white tint 85–92%, blur 16px | navy #0F172A tint 85–92%, blur 16px | Selected dashboard cards and authentication accents with stable text backing. |
| Ambient | blue tint on cool neutral, static | blue and violet tint on navy, static | Authentication and sales intelligence backgrounds. Keep charts and text on stable surfaces. |

Tint alpha applies to the background alone. Never lower whole-element opacity for translucent surfaces. The proposed material primitives are listed below.

| Token | Value |
|---|---|
| `blur.0` | 0px |
| `blur.12` | 12px |
| `blur.16` | 16px |
| `opacity.85` | 0.85 |
| `opacity.92` | 0.92 |
| `opacity.18` | 0.18 |

The 18 percent reference is exploratory for decorative layers. It is not a universal reading surface. Border highlights may use white at 15–25 percent on dark and slate at 10–20 percent on light. Evaluate actual contrast and boundaries.

Ambient gradients may blend blue #3B82F6 at 8 percent into transparent and violet #8B5CF6 at 5 percent into transparent. Overlay backdrop uses black at 40 percent light or 60 percent dark. Prefer opaque surfaces when filtering is unsupported or reduced transparency is requested where available. Liquid-glass-inspired highlights are conditional decoration, with no distorted text, complex refraction or required 3D.

## Grain

Prefer a bounded static local texture if later justified. Proposed decoration opacity 1–3 percent, apparent grain scale 1–2px, applied behind stable content on ambient backgrounds only. Dark profiles should use the lower end. SVG noise and CSS-compatible techniques require paint and browser review. Avoid animated noise, dense text, charts, repeated filters and external assets. No texture assets are created.

Validate scrolling navigation over dense tables, multiple glass cards, nested overlays, both themes, mobile devices, unsupported filtering and reduced transparency. Preserve RISK-015 until rendered evidence is available.

## Icons

Lucide is the approved primary direction. Verify license and selected package before adoption. Use 16px inline, 20px control, 24px navigation and 32px empty-state icons. Proposed stroke 2px at 24px, optically adjusted at smaller sizes. Align to text baselines and use current semantic foreground. Status icons accompany text. Decorative icons are hidden from assistive technology. Icon-only controls require accessible names and discoverable hints. Import only needed icons and verify tree shaking later.

Mirror back, forward, directional chevrons and sidebar movement in RTL when their meaning changes. Preserve logos, geographic maps, media controls, technical diagrams and universal status symbols. Match directional motion to the icon meaning.

## Semantic material aliases

| Token | Surface alias | Profile |
|---|---|---|
| `material.solid` | `surface.default` | Solid reading and data |
| `material.elevated` | `surface.elevated` | Raised solid cards |
| `material.frosted` | `surface.floating` | Conditional 92 percent tint and 12px blur |
| `material.glass` | `surface.elevated` | Conditional 85–92 percent tint and 16px blur |
| `material.ambient` | `surface.secondary` | Bounded decorative background |

The aliases provide a stable surface role. Blur and decorative layers remain separate primitives. A solid surface is the fallback for every translucent profile.


## Material application levels

| Level | Allowed contexts | Boundaries |
|---|---|---|
| Operational | Tables, finance, forms, editable fields, audit, complex filters and permission management | Solid stable surfaces. Prioritize readable data, predictable interactions and rendering cost. |
| Premium Glass | Selected navigation, dashboard cards, dialogs, drawers, toasts, command palette and popovers | Use the existing frosted or glass profiles with solid fallbacks. Review contrast over actual backgrounds. |
| Expressive Glass | Selected analytics, login and welcome, KPI highlights, dashboard visualization and ambient decoration | Justify each use. Keep text and data on stable backing. Liquid-inspired effects remain conditional. |

Tint opacity measures the background layer's coverage. Transparency is the remaining fraction. Whole-element opacity must not fade text. Existing profiles, grain, contrast evidence and RISK-015 remain in force. Reduced transparency and reduced motion require stable alternatives. Phase 12 validates rendered examples and Phases 16 and 19 assess runtime cost.


## R4 proposal

The [R4 visual proposals](r4-visual-proposals.md) record reconstructed values. VR-03 governs visual identity. The Product Owner accepted the native R4.2.1 foundation as partial. Preserve approved contracts and validate implementation in the browser.
