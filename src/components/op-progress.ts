import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A progress bar with a line of text under it.
 *
 * @slot - The text, such as "Encrypting 12 of 80".
 */
@customElement('op-progress')
export class OpProgress extends LitElement {
    static styles = [tokens, css`
        :host { color: var(--op-navy); display: block; font: 400 15px/1.5 var(--op-font-text); }
        progress { appearance: none; background: var(--op-line); border: 0; border-radius: 999px; display: block; height: 10px; margin-bottom: 8px; overflow: clip; width: 100%; }
        progress::-webkit-progress-bar { background: transparent; }
        progress::-webkit-progress-value { background: var(--op-green-dark); border-radius: 999px; }
        progress::-moz-progress-bar { background: var(--op-green-dark); border-radius: 999px; }
    `];

    @property({ type: Number }) value = 0;
    @property({ type: Number }) max = 100;
    @property() label = 'Progress';

    render() {
        return html`<progress .value=${this.value} max=${this.max} aria-label=${this.label}></progress><slot></slot>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-progress': OpProgress }
}
