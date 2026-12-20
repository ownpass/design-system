import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * The signed-out screens: a green panel with the pitch beside a form. Under 860px the panel sits on top, smaller.
 * Set `compact` to drop the panel, as in the extension popup.
 *
 * @slot aside - The panel: logo, headline, text.
 * @slot - The form.
 */
@customElement('op-auth-layout')
export class OpAuthLayout extends LitElement {
    static styles = [tokens, css`
        :host { color: var(--op-navy); display: grid; font: 400 15px/1.5 var(--op-font-text); grid-template-columns: 5fr 6fr; min-height: 100vh; }
        aside { background: var(--op-green); display: flex; flex-direction: column; gap: 28px; justify-content: center; padding: 48px; }
        main { align-content: center; background: var(--op-white); display: grid; justify-content: center; padding: 32px 24px; }
        .form { width: min(360px, calc(100vw - 48px)); }
        :host([compact]) { display: block; min-height: 0; }
        :host([compact]) aside { display: none; }
        :host([compact]) main { padding: 24px 20px; }
        :host([compact]) .form { width: auto; }
        @media (max-width: 860px) {
            :host { grid-template-columns: 100%; grid-template-rows: auto 1fr; }
            aside { gap: 16px; padding: 24px; }
            main { align-content: start; }
        }
    `];

    render() {
        return html`<aside><slot name="aside"></slot></aside><main><div class="form"><slot></slot></div></main>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-auth-layout': OpAuthLayout }
}
