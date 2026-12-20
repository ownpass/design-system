import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A short message that fades away, such as "Password copied". Place one in the page and call `show()`.
 * It is a live region, so a screen reader announces the message.
 */
@customElement('op-toast')
export class OpToast extends LitElement {
    static styles = [tokens, css`
        div {
            background: var(--op-navy); border-radius: var(--op-radius-control); bottom: 24px; color: var(--op-white); font: 400 15px/1.5 var(--op-font-text); left: 50%; opacity: 0;
            padding: 10px 18px; pointer-events: none; position: fixed; transform: translateX(-50%); transition: opacity 0.15s; z-index: 50;
        }
        div.show { opacity: 1; }
        @media (max-width: 860px) { div { bottom: 76px; } }
        @media (prefers-reduced-motion: reduce) { div { transition: none; } }
    `];

    @property() message = '';
    @state() private visible = false;
    #timer?: number;

    /** Shows `message` for `ms` milliseconds. */
    show(message: string, ms = 2500): void {
        this.message = message;
        this.visible = true;
        window.clearTimeout(this.#timer);
        this.#timer = window.setTimeout(() => { this.visible = false; }, ms);
    }

    disconnectedCallback(): void {
        window.clearTimeout(this.#timer);
        super.disconnectedCallback();
    }

    render() {
        return html`<div class=${this.visible ? 'show' : ''} role="status" aria-live="polite">${this.message}</div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-toast': OpToast }
}
