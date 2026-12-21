import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A password or key shown character by character: digits in green and symbols in amber, in a monospace
 * face, so a person can read it out or copy it by hand without mixing up a 0 and an O. Hidden, it shows dots.
 *
 * Spaces are kept, so a passphrase reads as words.
 */
@customElement('op-password')
export class OpPassword extends LitElement {
    static styles = [tokens, css`
        :host { color: var(--op-navy); display: inline; font: 500 16px/1.6 var(--op-font-mono); overflow-wrap: anywhere; }
        :host([large]) { font-size: 20px; line-height: 1.8; }
        .d { color: var(--op-green-dark); }
        .s { color: var(--op-amber); }
        .none { color: var(--op-muted); font-family: var(--op-font-text); }
    `];

    @property() value = '';
    /** False shows dots instead of the characters. */
    @property({ type: Boolean }) shown = true;
    @property({ type: Boolean, reflect: true }) large = false;
    /** Shown when `value` is empty. */
    @property() empty = '';

    render() {
        if (!this.value) return html`<span class="none">${this.empty}</span>`;
        if (!this.shown) return html`<span aria-label="Hidden">${'\u2022'.repeat(Math.min(this.value.length, 16))}</span>`;

        return html`${[...this.value].map((c) => html`<span class=${/\d/.test(c) ? 'd' : /[^a-zA-Z\s]/.test(c) ? 's' : ''}>${c}</span>`)}`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-password': OpPassword }
}
