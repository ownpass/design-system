# @ownpass/design-system

Design tokens (CSS variables) and presentational [Lit](https://lit.dev) web components for OwnPass. A Storybook documents them. The Storybook is not shipped to the apps.

Components are presentational: properties in, events out. They make no API or crypto calls and work inside a shadow root, such as the browser extension's content script.

## Use

Install a released version as a git dependency pinned to a tag (`prepare` builds the package on install):

```
npm install github:ownpass/design-system#v0.1.0
```

```ts
import '@ownpass/design-system/tokens.css'; // :root and :host variables
import '@ownpass/design-system/fonts.css';  // once per document, @font-face does not work in a shadow root
import '@ownpass/design-system';            // registers the op-* elements
```

```html
<op-button variant="quiet">Cancel</op-button>
<op-input label="Username"></op-input>
```

Each component includes the tokens itself, so inside a shadow root only `fonts.css` has to be loaded in the surrounding document. `lit` is a peer dependency.

## Components

| Group | Elements |
| --- | --- |
| Actions | `op-button` (also a link with `href`, submits and resets forms), `op-icon-button`, `op-icon` (item types and interface icons) |
| Forms (all take part in a form: `name`, `required`, `FormData`, `reset`) | `op-input`, `op-textarea`, `op-select`, `op-secret-input` (show, generate), `op-checkbox`, `op-radio`, `op-choice-tile`, `op-segmented`, `op-range`, `op-drop-zone` |
| Display | `op-entry-card`, `op-type-card`, `op-data-row`, `op-copyable`, `op-otp-code`, `op-badge`, `op-strength-meter`, `op-notice`, `op-empty`, `op-steps`, `op-progress`, `op-avatar`, `op-list-row`, `op-password`, `op-stat`, `op-outcome` |
| Overlays | `op-dialog`, `op-menu`, `op-toast`, `op-command-palette` |
| Layout | `op-app-shell`, `op-nav-link`, `op-nav-heading`, `op-split-view`, `op-page-head`, `op-section`, `op-field-group`, `op-auth-layout` |

Events are `op-*` CustomEvents (`op-input`, `op-change`, `op-select`, `op-copy`, `op-generate`, `op-files`, `op-close`, `op-query`, `op-run`). Copying, generating, computing a TOTP or reading a file stays in the app.

## Develop

```
npm install
npm run storybook        # http://localhost:6006
npm run build            # dist/ (JS and types)
npm run typecheck
```

| Layout | |
| --- | --- |
| `src/tokens.css` | The tokens. Single source, also wrapped as a Lit stylesheet in `src/tokens.ts`. |
| `src/fonts.css`, `src/fonts/` | Red Hat Display, Red Hat Text, Source Code Pro (OFL). |
| `src/components/` | One file per `op-*` element. |
| `stories/` | Storybook stories. |

## Releasing

Bump `version`, commit, tag `vX.Y.Z`, push the tag. Apps then pin that tag.
