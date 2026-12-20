import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * An entry in the sidebar. A link when `href` is set, a button otherwise.
 *
 * @slot - The text.
 * @slot end - A count or a small mark at the end.
 */
@customElement('op-nav-link')
export class OpNavLink extends LitElement {
    static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
    static styles = [tokens, css`
        :host { display: block; }
        .item {
            align-items: center; background: none; border: 0; border-radius: var(--op-radius-control); box-sizing: border-box; color: var(--op-navy); cursor: pointer; display: flex;
            font: 500 15px var(--op-font-text); gap: 8px; justify-content: space-between; padding: 9px 12px; text-align: left; text-decoration: none; width: 100%; white-space: nowrap;
        }
        .item:hover { background: rgba(255, 255, 255, 0.35); }
        .item:focus-visible { outline: 3px solid var(--op-navy); outline-offset: 2px; }
        :host([current]) .item { background: var(--op-white); }
        .text { overflow: hidden; text-overflow: ellipsis; }
        ::slotted([slot=end]) { font-size: 13px; }
    `];

    @property() href?: string;
    @property({ type: Boolean, reflect: true }) current = false;

    render() {
        const inner = html`<span class="text"><slot></slot></span><slot name="end"></slot>`;

        return this.href === undefined
            ? html`<button type="button" class="item" aria-current=${this.current ? 'page' : (undefined as unknown as string)}>${inner}</button>`
            : html`<a class="item" href=${this.href} aria-current=${this.current ? 'page' : (undefined as unknown as string)}>${inner}</a>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-nav-link': OpNavLink }
}
