import { unsafeCSS } from 'lit';
import tokensCss from './tokens.css?inline';

/** The tokens as a Lit stylesheet. Every component includes it, so it works in any shadow root. */
export const tokens = unsafeCSS(tokensCss);
