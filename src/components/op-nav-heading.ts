import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/** A small heading that groups entries in the sidebar. */
@customElement('op-nav-heading')
export class OpNavHeading extends LitElement {
    static styles = [tokens, css`
        :host { color: var(--op-navy); display: block; font: 700 12px var(--op-font-text); letter-spacing: 0.06em; text-transform: uppercase; }
        span { display: block; padding: 14px 12px 4px; }
    `];

    render() { return html`<span><slot></slot></span>`; }
}

declare global {
    interface HTMLElementTagNameMap { 'op-nav-heading': OpNavHeading }
}
