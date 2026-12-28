# Authentication visual review

The Product Owner rejected the earlier narrow card and the subsequent particle, orbit, gradient-button and A-logo exploration. The current review covers sign-in, password recovery and password reset only.

## Intended experience

- The local CRM Project identity uses a restrained three-node relationship mark.
- Desktop places a product-shaped Contacts preview beside the form. It contains structural placeholders and no invented business data.
- Mobile prioritizes the form and keeps touch targets and text at usable sizes.
- Vector flags switch directly between English and Persian. The appearance icon switches directly between light and dark.
- Email and password validation identifies the affected field. Loading is visible on the submit button.
- Recovery gives an account-neutral response. The backend sends a time-limited link for an eligible account through the configured SMTP service. The reset page uses that link's token and the current password policy.
- The primary button uses a solid color. The form has a visible keyboard focus indicator. The layout has no decorative motion.

## Verification

Check desktop, tablet and mobile in English and Persian, light and dark. Exercise focus, keyboard, validation, password visibility, appearance and language switches, recovery and reset with the isolated test database. The approved Phase 16 visual reference informs color and material, while this screen awaits a new Product Owner visual decision.

The generated [concept image](../../design/reviews/auth-refresh/concept-direction.png) was used only to compare composition. Its invented names and data were not included in the application. Production browser captures are available for [English dark desktop](../../design/reviews/auth-refresh/v2-en-dark-desktop.png), [English light desktop](../../design/reviews/auth-refresh/v2-en-light-desktop.png), [English dark mobile](../../design/reviews/auth-refresh/v2-en-dark-mobile.png), [Persian dark mobile](../../design/reviews/auth-refresh/v2-fa-dark-mobile.png) and [Persian light desktop](../../design/reviews/auth-refresh/v2-fa-light-desktop.png). Earlier captures are retained as rejected exploration. The [review brief](auth-redesign-brief.md) records the current scope and remaining visual approval.
