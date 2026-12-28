# Tokens and themes

All values below are proposed R4 visual values. The application token registry remains unchanged until approval. The shared source is `design/CRM Design Generator/src/visual-spec.ts`. The export is explicit and should be reviewed with the source.

## Primitives

| Name | Proposed value |
| --- | --- |
| graphite | `#07131F` |
| midnight | `#0C1928` |
| navy | `#122439` |
| slate | `#1B3041` |
| steel | `#294659` |
| mist | `#AFC4D6` |
| ice | `#EAF4FF` |
| white | `#FFFFFF` |
| emerald | `#00D5A1` |
| teal | `#10C5CE` |
| violet | `#A46CFF` |
| indigo | `#7084FF` |
| amber | `#FFC45A` |
| coral | `#FF638F` |
| mint | `#D4F5EA` |
| lavender | `#E8DFFF` |
| deepGreen | `#006B56` |
| deepTeal | `#006E78` |
| deepViolet | `#6840B2` |
| deepIndigo | `#4255B6` |
| deepAmber | `#875000` |
| deepCoral | `#A82B52` |
| pale | `#F3F4FC` |
| line | `#C1CDDF` |

## Semantic roles

| Role | Light | Dark |
| --- | --- | --- |
| background | #F3F4FC | #07131F |
| foreground | #122039 | #EAF4FF |
| muted | #495C72 | #AFC4D6 |
| surface | #F8F9FF | #0C1928 |
| elevated | #FFFFFF | #1B3041 |
| overlay | #F0F1FB | #122439 |
| border | #C1CDDF | #294659 |
| divider | #D6DDE9 | #22394A |
| primary | #006B56 | #00D5A1 |
| secondary | #006E78 | #10C5CE |
| accent | #6840B2 | #A46CFF |
| onPrimary | #FFFFFF | #07131F |
| focus | #6840B2 | #A46CFF |
| hover | #E1E9F4 | #233D4F |
| pressed | #BCE9DB | #075B50 |
| active | #006B56 | #00D5A1 |
| selected | #D4F5EA | #075B50 |
| disabled | #CDD5E1 | #34495A |
| success | #006B56 | #00D5A1 |
| warning | #875000 | #FFC45A |
| error | #A82B52 | #FF638F |
| information | #4255B6 | #7084FF |
| ambientPurple | #E8DFFF | #45217B |
| ambientTeal | #D4F5EA | #005D57 |

## Component aliases

| Name | Proposed value |
| --- | --- |
| button/primary | `primary` |
| button/label | `onPrimary` |
| button/hover | `hover` |
| button/pressed | `pressed` |
| button/focus | `focus` |
| button/disabled | `disabled` |
| button/secondary | `surface` |
| button/border | `border` |
| icon-button/default | `muted` |
| icon-button/hover | `hover` |
| icon-button/active | `active` |
| icon-button/focus | `focus` |
| icon-button/disabled | `disabled` |
| input/surface | `surface` |
| input/border | `border` |
| input/focus | `focus` |
| input/text | `foreground` |
| input/placeholder | `muted` |
| input/invalid | `error` |
| input/disabled | `disabled` |
| form/label | `foreground` |
| form/helper | `muted` |
| form/error | `error` |
| form/required | `error` |
| select/surface | `surface` |
| select/border | `border` |
| select/selected | `selected` |
| select/focus | `focus` |
| combobox/surface | `surface` |
| combobox/option | `foreground` |
| combobox/hover | `hover` |
| combobox/selected | `selected` |
| checkbox/checked | `primary` |
| checkbox/mark | `onPrimary` |
| checkbox/border | `border` |
| checkbox/focus | `focus` |
| radio/checked | `primary` |
| radio/mark | `onPrimary` |
| radio/border | `border` |
| radio/focus | `focus` |
| switch/on | `primary` |
| switch/off | `border` |
| switch/thumb | `elevated` |
| switch/focus | `focus` |
| slider/track | `border` |
| slider/value | `primary` |
| slider/thumb | `elevated` |
| slider/focus | `focus` |
| tabs/label | `muted` |
| tabs/active | `primary` |
| tabs/indicator | `primary` |
| tabs/focus | `focus` |
| badge/default | `overlay` |
| badge/success | `success` |
| badge/warning | `warning` |
| badge/error | `error` |
| badge/information | `information` |
| badge/disabled | `disabled` |
| avatar/surface | `overlay` |
| avatar/label | `foreground` |
| avatar/presence | `success` |
| avatar/border | `border` |
| chip/surface | `overlay` |
| chip/label | `foreground` |
| chip/selected | `selected` |
| chip/remove | `muted` |
| card/surface | `surface` |
| card/border | `border` |
| card/title | `foreground` |
| card/description | `muted` |
| glass/surface | `elevated` |
| glass/border | `border` |
| glass/highlight | `ambientPurple` |
| navigation/selected | `selected` |
| navigation/label | `foreground` |
| navigation/icon | `muted` |
| navigation/active | `active` |
| navigation/hover | `hover` |
| dropdown/surface | `overlay` |
| dropdown/border | `border` |
| dropdown/hover | `hover` |
| dropdown/selected | `selected` |
| popover/surface | `overlay` |
| popover/border | `border` |
| popover/text | `foreground` |
| tooltip/surface | `elevated` |
| tooltip/text | `foreground` |
| tooltip/border | `border` |
| dialog/surface | `overlay` |
| dialog/title | `foreground` |
| dialog/scrim | `background` |
| dialog/border | `border` |
| drawer/surface | `overlay` |
| drawer/title | `foreground` |
| drawer/border | `border` |
| toast/surface | `overlay` |
| toast/success | `success` |
| toast/error | `error` |
| toast/warning | `warning` |
| toast/information | `information` |
| toast/text | `foreground` |
| alert/success | `success` |
| alert/error | `error` |
| alert/warning | `warning` |
| alert/information | `information` |
| loading/indicator | `primary` |
| loading/track | `border` |
| loading/label | `muted` |
| skeleton/base | `overlay` |
| skeleton/highlight | `hover` |
| empty/surface | `surface` |
| empty/title | `foreground` |
| empty/description | `muted` |
| error-state/surface | `surface` |
| error-state/icon | `error` |
| error-state/label | `foreground` |
| permission/surface | `surface` |
| permission/icon | `warning` |
| permission/label | `foreground` |
| file-upload/surface | `surface` |
| file-upload/border | `border` |
| file-upload/active | `primary` |
| file-upload/error | `error` |
| calendar/surface | `surface` |
| calendar/today | `primary` |
| calendar/selected | `selected` |
| calendar/disabled | `disabled` |
| date-picker/surface | `overlay` |
| date-picker/focus | `focus` |
| date-picker/selected | `selected` |
| table/surface | `surface` |
| table/header | `elevated` |
| table/divider | `divider` |
| table/selected | `selected` |
| table/hover | `hover` |
| table/text | `foreground` |
| filter/surface | `overlay` |
| filter/active | `primary` |
| filter/chip | `selected` |
| filter/border | `border` |
| pagination/active | `selected` |
| pagination/label | `foreground` |
| pagination/disabled | `disabled` |
| chart/surface | `surface` |
| chart/axis | `muted` |
| chart/grid | `divider` |
| chart/selection | `primary` |
| chart/tooltip | `overlay` |
| geography/surface | `surface` |
| geography/marker | `accent` |
| geography/selection | `primary` |
| geography/label | `foreground` |
| widget/surface | `elevated` |
| widget/title | `foreground` |
| widget/value | `foreground` |
| widget/trend | `success` |
| workflow/active | `primary` |
| workflow/complete | `success` |
| workflow/pending | `muted` |
| workflow/error | `error` |

## Themes

System resolves to Light or Dark using the operating-system preference. The local Figma generator uses separate semantic collections for Starter compatibility. Component aliases resolve within each theme. Native binding verification remains pending.

## Contrast

Run node qa/quality.cjs from the plugin directory for computed foreground and surface contrast. Validate additional states and composited backgrounds in the final UI.

## R4.2 proposed extensions

The generator derives five tonal steps (100, 300, 500, 700, 900) for 15 families from the proposed base colors using deterministic sRGB mixing. The separate transparent variable has alpha zero. The tone values are proposals and are not measurements of VR-03. Semantic aliases cover canvas, elevated and interactive surfaces, text, borders, selection, scrim, feedback, loading and progress. Feedback aliases distinguish foreground, background, border and icon roles. The canonical mappings are roles42 and toneFamilies in the plugin source. Component mappings remain in componentTokens. Light and Dark each use one mode per collection. System resolves to the operating-system Light or Dark preference. Native theme switching remains unverified.

The generator verifies existing owned color and geometry values and text style metrics before reuse. Existing application tokens require separate approval and migration.

### R4.2 token mapping

| Additional role | Existing semantic role in each theme |
| --- | --- |
| canvas | background |
| backgroundElevated | elevated |
| surfaceSecondary | surface |
| surfaceInteractive | hover |
| surfaceSelected | selected |
| surfaceDisabled | disabled |
| textPrimary | foreground |
| textSecondary | muted |
| textMuted | muted |
| textDisabled | muted |
| textInverse | onPrimary |
| borderDefault | border |
| borderSubtle | divider |
| borderStrong | muted |
| borderInteractive | focus |
| secondary | secondary |
| selection | selected |
| scrim | background |
| neutral | muted |
| loading | primary |
| progress | primary |
| partialSuccess | warning |
| actionRequired | warning |
| pending | muted |
| hovered | hover |
| pressed | pressed |
| focused | focus |
| successForeground | success |
| successBackground | selected |
| successBorder | success |
| successIcon | success |
| errorForeground | error |
| errorBackground | overlay |
| errorBorder | error |
| errorIcon | error |
| warningForeground | warning |
| warningBackground | overlay |
| warningBorder | warning |
| warningIcon | warning |
| informationForeground | information |
| informationBackground | overlay |
| informationBorder | information |
| informationIcon | information |

| Tonal family | Base proposal |
| --- | --- |
| neutral | #AFC4D6 |
| graphite | #07131F |
| emerald | #00D5A1 |
| teal | #10C5CE |
| cyan | #38BDF8 |
| violet | #A46CFF |
| indigo | #7084FF |
| blue | #467BDF |
| green | #26966C |
| amber | #FFC45A |
| orange | #E87930 |
| red | #D94750 |
| pink | #FF638F |
| white | #FFFFFF |
| black | #000000 |

Map semantic identifiers to CSS custom properties with theme-specific values. Preserve component aliases and approved application tokens until approval. Tone steps are 100, 300, 500, 700 and 900. Transparent is an alpha-zero color.
