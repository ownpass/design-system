import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A message in a band: a warning above the vault, a note in a form, or an error.
 *
 * @slot - The message.
 * @slot action - An optional button.
 */
@customElement('op-notice')
export class OpNotice extends LitElement {
    static styles = [tokens, css`
        :host { display: block; }
        div { align-items: center; background: var(--op-notice-bg); border: 1px solid var(--op-notice-border); border-radius: var(--op-radius-control); color: var(--op-navy); display: flex; flex-wrap: wrap; font: 400 15px/1.5 var(--op-font-text); gap: 8px 12px; padding: 12px 16px; }
        :host([variant=error]) div { background: var(--op-red-tint); border-color: var(--op-red); }
        :host([variant=info]) div { background: var(--op-green-tint); border-color: var(--op-green-dark); }
        :host([band]) div { border-radius: 0; border-width: 0 0 1px; padding: 12px 24px; }
        span { flex: 1; min-width: 12em; }
    `];

    @property({ reflect: true }) variant: 'warning' | 'error' | 'info' = 'warning';
    /** Full width with no rounded corners, for the top of the page. */
    @property({ type: Boolean, reflect: true }) band = false;

    render() {
        return html`<div role=${this.variant === 'error' ? 'alert' : 'status'}><span><slot></slot></span><slot name="action"></slot></div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-notice': OpNotice }
}
