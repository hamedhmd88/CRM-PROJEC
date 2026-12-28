# Motion system

## Primitive registry

Motion communicates state, hierarchy, spatial change or data change. Essential content is available immediately. CSS transitions serve simple state changes. Motion may support appropriate React layout and presence. GSAP needs a specific justified case. ECharts owns chart animation. Avoid multiple engines for one responsibility.

| Token | Proposed value |
|---|---|
| `motion.duration.instant` | 0ms |
| `motion.duration.fast` | 120ms |
| `motion.duration.normal` | 180ms |
| `motion.duration.moderate` | 240ms |
| `motion.duration.slow` | 320ms |
| `motion.duration.data` | 480ms |
| `motion.easing.standard` | cubic-bezier(0.2, 0, 0, 1) |
| `motion.easing.enter` | cubic-bezier(0, 0, 0.2, 1) |
| `motion.easing.exit` | cubic-bezier(0.4, 0, 1, 1) |
| `motion.easing.emphasized` | cubic-bezier(0.2, 0, 0, 1) |
| `motion.easing.linear` | linear |
| `motion.spring.stiffness` | 300 |
| `motion.spring.damping` | 30 |
| `motion.spring.mass` | 1 |
| `motion.stagger.interval` | 30ms |
| `motion.stagger.max` | 120ms |
| `motion.distance.small` | 4px |
| `motion.distance.overlay` | 8px |
| `motion.scale.enter` | 0.98 |

Spring values are candidates for Motion's spring model. They require tuning and are not directly portable to CSS or another engine. Avoid elastic overshoot in data and critical controls. Easing is an illustrative specification value.

## Semantic motion registry

| Role | Duration alias | Easing alias |
|---|---|---|
| `motion.interaction.hover` | `motion.duration.fast` | `motion.easing.standard` |
| `motion.interaction.press` | `motion.duration.fast` | `motion.easing.standard` |
| `motion.overlay.enter` | `motion.duration.moderate` | `motion.easing.enter` |
| `motion.overlay.exit` | `motion.duration.normal` | `motion.easing.exit` |
| `motion.layout.expand` | `motion.duration.moderate` | `motion.easing.standard` |
| `motion.layout.collapse` | `motion.duration.normal` | `motion.easing.exit` |
| `motion.feedback.appear` | `motion.duration.normal` | `motion.easing.enter` |
| `motion.feedback.dismiss` | `motion.duration.fast` | `motion.easing.exit` |
| `motion.data.update` | `motion.duration.data` | `motion.easing.standard` |
| `motion.page.transition` | `motion.duration.moderate` | `motion.easing.standard` |

## Pattern foundations

| Pattern | Purpose and mechanism | Entry and exit | Reduced motion |
|---|---|---|---|
| Hover, press, focus, selection | CSS state feedback using interaction roles | Immediate focus ring, short color transition | Immediate visible state |
| Checkbox, radio, switch | CSS state change | Small indicator movement, reverse on change | Immediate checked state |
| Menu, tooltip, popover | CSS or Motion overlay roles | Fade and at most 4px translation, reverse on close | Immediate visibility |
| Dialog, command, drawer | Motion only where needed for presence | Fade or directional slide up to 8px, exit shorter | Immediate placement and focus |
| Accordion, tabs | CSS or Motion layout roles | Explain disclosure or selection | Immediate expanded content |
| Sidebar, panels, widgets | Motion layout role when orientation benefits | Preserve position and focus | Immediate layout |
| Board movement | Interaction-owned movement | Confirm accepted destination, revert rejected move | Direct position update and text |
| Navigation, authentication | Optional page role | Content available immediately, no blocking exit | Immediate navigation |
| KPI, chart, filters | ECharts or data role | Update actual values, avoid misleading interpolation | Final values and static chart |
| Geographic flows | Conditional ECharts animation | Show actual direction and magnitude | Static arcs and table |
| Loading, progress | State indicator | Indeterminate only when progress is unknown | Static labeled loading or progress |

Interrupt or reverse from current visual state on rapid input. State changes and focus follow the actual operation. Cancel on unmount and navigation. Do not retain invisible focusable elements during exit. Directional motion follows logical start and end in RTL. Respect system reduced motion in CSS, JavaScript and chart options. Do not add a user setting without product approval.

Use transform and opacity for bounded transitions where suitable. Layout, blur and large paint surfaces require profiling. Avoid parallax, animated grain, offscreen animation, permanent GPU promotion and repeated background work. Pause nonessential activity in background tabs. Measure rapid interaction, scrolling, dashboard updates and low-power devices in later phases. No performance measurements were taken.

## Interaction and performance boundaries

Focus appears immediately and persists while focused. Hover, press, checked and selected states use semantic color and shape even when motion is disabled. Menu and tooltip exit cannot retain focus. Dialog and drawer focus follows the interaction contract and returns to the trigger where appropriate. Opening direction follows logical inline or block edges. A collapsing panel must keep the active control reachable.

Use a maximum 120ms total stagger for nonessential grouped entrances. Omit stagger for dense tables, keyboard navigation and reduced motion. Avoid automatic page entrance sequences. For drag, preserve the current position and announce the destination through the interaction pattern. Cancel on escape and restore the original state. Data updates expose real values immediately. Loading indicators reflect real pending work and never imply invented progress.

Prefer immediate changes for reduced motion. An optional short opacity change is acceptable where it communicates state without spatial movement. Disable chart interpolation, animated geographic arcs, parallax and repeated decoration. Retain a static loading label and progress value where available. Validate system preference changes during an active animation.


## R4 proposal

The [R4 visual proposals](r4-visual-proposals.md) record reconstructed values. VR-03 governs visual identity. The Product Owner accepted the native R4.2.1 foundation as partial. Preserve approved contracts and validate implementation in the browser.
