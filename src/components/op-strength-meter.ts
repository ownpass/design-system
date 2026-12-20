import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * Three bars and a word for how strong a password is. The app decides the level.
 *
 * @slot - The word, such as "Strong".
 */
@customElement('op-strength-meter')
export class OpStrengthMeter extends LitElement {
    static styles = [tokens, css`
        :host { --level: var(--op-line); align-items: center; color: var(--op-navy); display: flex; font: 400 15px var(--op-font-text); gap: 10px; }
        .bars { display: flex; gap: 4px; }
        i { background: var(--op-line); border-radius: 3px; display: block; height: 8px; width: 28px; }
        :host([level=weak]) { --level: var(--op-red); }
        :host([level=fair]) { --level: var(--op-amber); }
        :host([level=strong]) { --level: var(--op-green-dark); }
        :host([level=weak]) i:nth-child(1), :host([level=fair]) i:nth-child(-n+2), :host([level=strong]) i { background: var(--level); }
    `];

    @property({ reflect: true }) level: 'weak' | 'fair' | 'strong' | '' = '';

    render() {
        return html`<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span><span><slot></slot></span>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-strength-meter': OpStrengthMeter }
}
