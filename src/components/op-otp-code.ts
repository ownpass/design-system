import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/** The current one-time code and the seconds it stays valid. The app computes both. */
@customElement('op-otp-code')
export class OpOtpCode extends LitElement {
    static styles = [tokens, css`
        :host { align-items: baseline; color: var(--op-navy); display: flex; font: 400 15px var(--op-font-text); gap: 14px; }
        .digits { font: 600 28px var(--op-font-mono); white-space: nowrap; }
        .left { color: var(--op-muted); font-size: 13px; white-space: nowrap; }
        .left.soon { color: var(--op-amber); font-weight: 700; }
        .invalid { color: var(--op-muted); }
    `];

    @property() code = '';
    /** Seconds until the code changes. */
    @property({ type: Number }) left = 0;
    /** The setup key cannot be read. */
    @property({ type: Boolean }) invalid = false;

    render() {
        if (this.invalid) return html`<span class="invalid">Not a valid setup key. Edit the item to fix it.</span>`;
        const half = Math.ceil(this.code.length / 2);

        return html`<span class="digits">${this.code.slice(0, half)} ${this.code.slice(half)}</span>
            <span class="left ${this.left <= 5 ? 'soon' : ''}">${this.left} s left</span>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-otp-code': OpOtpCode }
}
