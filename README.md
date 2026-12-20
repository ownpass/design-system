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
