import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * The signed-out screens: a green panel with the pitch beside a form. Under 860px the panel sits on top, smaller.
 * Set `compact` to drop the panel, as in the extension popup.
 * The panel is made from properties and not slots, so a page stylesheet that styles `h2` or `img` cannot change it.
 *
 * @slot - The form.
 * @slot aside - Extra content under the pitch.
 */
@customElement('op-auth-layout')
export class OpAuthLayout extends LitElement {
    static styles = [tokens, css`
        :host { color: var(--op-navy); display: grid; font: 400 15px/1.5 var(--op-font-text); grid-template-columns: 5fr 6fr; min-height: 100vh; }
        aside { background: var(--op-green); box-sizing: border-box; display: flex; flex-direction: column; gap: 28px; justify-content: center; padding: 48px; }
        img { height: 180px; margin: -20px 0 0 -20px; width: 180px; }
        h2 { font: 700 clamp(30px, 3.6vw, 46px) / 1.2 var(--op-font-display); letter-spacing: -0.01em; margin: 0; max-width: 11em; }
        p { margin: 0; max-width: 34em; }
        main { align-content: center; background: var(--op-white); display: grid; justify-content: center; padding: 32px 24px; }
        .form { width: min(360px, calc(100vw - 48px)); }
        :host([compact]) { display: block; min-height: 0; }
        :host([compact]) aside { display: none; }
        :host([compact]) main { display: block; padding: 24px 20px; }
        :host([compact]) .form { width: auto; }
        @media (max-width: 860px) {
            :host { grid-template-columns: 100%; grid-template-rows: auto 1fr; }
            aside { gap: 16px; padding: 24px; }
            img { height: 96px; margin: -10px 0 -10px -10px; width: 96px; }
            h2 { font-size: 24px; }
            p { display: none; }
            main { align-content: start; }
        }
    `];

    /** The headline of the panel. */
    @property() heading = '';
    /** A sentence under the headline. Hidden on a narrow screen. */
    @property() text = '';
    /** The address of the logo picture. */
    @property() logo = '';
    @property() logoAlt = '';
    @property({ type: Boolean, reflect: true }) compact = false;

    render() {
        return html`<aside>
            ${this.logo ? html`<img src=${this.logo} alt=${this.logoAlt}>` : ''}
            ${this.heading ? html`<h2>${this.heading}</h2>` : ''}
            ${this.text ? html`<p>${this.text}</p>` : ''}
            <slot name="aside"></slot>
        </aside><main><div class="form"><slot></slot></div></main>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-auth-layout': OpAuthLayout }
}
