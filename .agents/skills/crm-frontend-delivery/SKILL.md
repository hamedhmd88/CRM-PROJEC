---
name: crm-frontend-delivery
description: Implement and review CRM frontend foundations and UI against the active reference manifest, approved contracts and bilingual accessibility requirements.
---

Read docs/INDEX.md, the active feature contracts, design-system, component-architecture, ui-patterns and page-architecture owners as needed. Use the reference manifest and executable foundations for visual identity.

Reuse shared tokens and components. Keep proposed values separate from approved registry changes. Implement logical CSS properties, English LTR and Persian RTL, Geist and Vazirmatn, localized dates and numbers, both themes and reduced motion.

Follow docs/architecture/feature-implementation-guide.md for CSS ownership: tokens.css for global values, base.css for defaults, and one optional styles.css beside each reusable control. Keep feature-specific selectors in feature CSS and responsive rules with their owner. Run npm run check:styles and inspect the mobile cascade, especially shell visibility.

Compose the shell, authentication layouts, forms, tables, filters, feedback and charts from approved contracts. Preserve server authorization and data scope. Synthetic reference content does not authorize features.

Run relevant browser interaction tests and inspect screenshots against the active reference manifest at risk-based widths. Check focus, keyboard, contrast over glass, overflow and text expansion. Record defects and obtain Product Owner review for consequential visual changes.

Apply the behavior, accessibility, locale, theme, responsive and visual verification standards in docs/architecture/testing-strategy.md. Synchronize owning contracts and record browser evidence and owner approval when applicable.


Phase 16.1 uses the shared runtime token registry and distinct glass materials. Exercise shared filters, feedback and chart lifecycle across locales and themes. Keep production metrics and authorization server-owned. Explain non-obvious behavior with clear English comments.
