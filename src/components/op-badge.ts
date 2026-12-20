import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A small pill. `type` is the item type, `weak` and `fair` mark a password that is not strong, `pending` waits for something.
 * With `href` it is a link, for a type that filters the list.
 *
 * @slot - The text.
 */
@customElement('op-badge')
export class OpBadge extends LitElement {
    static styles = [tokens, css`
        :host { display: inline-block; font: 600 13px var(--op-font-text); }
        .badge { background: var(--op-green-tint); border-radius: 999px; color: var(--op-green-dark); display: inline-block; padding: 2px 12px; text-decoration: none; white-space: nowrap; }
        a.badge:hover { background: var(--op-green); color: var(--op-navy); }
        a.badge:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
        :host([variant=weak]) .badge { background: var(--op-red-tint); color: var(--op-red); font-size: 12px; padding: 2px 8px; }
        :host([variant=fair]) .badge { background: var(--op-amber-tint); color: var(--op-amber); font-size: 12px; padding: 2px 8px; }
        :host([variant=pending]) .badge { background: var(--op-amber-tint); color: var(--op-amber); }
        :host([variant=neutral]) .badge { background: var(--op-porcelain); color: var(--op-muted); }
    `];

    @property({ reflect: true }) variant: 'type' | 'weak' | 'fair' | 'pending' | 'neutral' = 'type';
    @property() href?: string;

    render() {
        return this.href === undefined
            ? html`<span class="badge"><slot></slot></span>`
            : html`<a class="badge" href=${this.href}><slot></slot></a>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-badge': OpBadge }
}
