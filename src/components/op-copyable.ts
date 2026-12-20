import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emit } from '../events.js';
import { tokens } from '../tokens.js';

/**
 * A value that is copied when clicked. The element does not touch the clipboard: it fires an event, and the app
 * copies and shows its own confirmation. That keeps the clipboard rules (clearing it later) in one place.
 *
 * @slot - What is shown.
 * @fires op-copy - When activated. `detail.value` holds `value`.
 */
@customElement('op-copyable')
export class OpCopyable extends LitElement {
    static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
    static styles = [tokens, css`
        :host { display: block; }
        button {
            background: none; border: 0; border-radius: var(--op-radius-control); color: inherit; cursor: pointer; display: block; font: inherit;
            margin: -6px -8px; padding: 6px 36px 6px 8px; position: relative; text-align: left; user-select: text; width: calc(100% + 16px);
        }
        button::after {
            background: var(--op-muted); content: ''; height: 16px; opacity: 0.45; position: absolute; right: 10px; top: 50%; transform: translateY(-50%); width: 16px;
            -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Crect x='9' y='9' width='11' height='11' rx='2'/%3E%3Cpath d='M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3'/%3E%3C/svg%3E") center / contain no-repeat;
            mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Crect x='9' y='9' width='11' height='11' rx='2'/%3E%3Cpath d='M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3'/%3E%3C/svg%3E") center / contain no-repeat;
        }
        button:hover { background: var(--op-porcelain); }
        button:hover::after { background: var(--op-green-dark); opacity: 1; }
        button:active { background: var(--op-green-tint); }
        button:focus-visible { outline: var(--op-focus-ring); outline-offset: 1px; }
        :host([mono]) button { font-family: var(--op-font-mono); }
        :host([large]) button { font-size: 20px; }
    `];

    @property() value = '';
    /** An accessible name that says what is copied, such as "Copy password". */
    @property() label = 'Copy';
    @property({ type: Boolean, reflect: true }) mono = false;
    @property({ type: Boolean, reflect: true }) large = false;

    render() {
        return html`<button type="button" title=${this.label} @click=${() => emit(this, 'op-copy', { value: this.value })}><slot></slot></button>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-copyable': OpCopyable }
}
