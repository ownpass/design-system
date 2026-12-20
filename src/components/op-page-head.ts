import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * The title of a page with room for a button at the end. Set `sticky` to keep it in view while the page scrolls under it.
 *
 * @slot - An optional line under the title.
 * @slot action - Buttons at the end.
 */
@customElement('op-page-head')
export class OpPageHead extends LitElement {
    static styles = [tokens, css`
        :host { background: var(--op-white); display: block; }
        .wrap { padding: 32px 0 8px; }
        :host([flush]) .wrap { padding: 0 0 8px; }
        :host([sticky]) { position: sticky; top: var(--op-shell-top, 0px); z-index: 1; }
        .head { align-items: center; display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; }
        .text { display: flex; flex: 1; flex-direction: column; gap: 4px; min-width: 0; }
        h1 { color: var(--op-navy); font: 700 30px/1.2 var(--op-font-display); letter-spacing: -0.01em; margin: 0; overflow-wrap: anywhere; }
        .sub { color: var(--op-muted); font: 400 15px/1.5 var(--op-font-text); }
        .action { align-items: center; display: flex; gap: 8px; }
        @media (max-width: 860px) { .wrap { padding-top: 24px; } :host([flush]) .wrap { padding-top: 0; } }
    `];

    @property() heading = '';
    @property({ type: Boolean, reflect: true }) sticky = false;
    /** No padding above, for a pane that already has its own. */
    @property({ type: Boolean, reflect: true }) flush = false;

    render() {
        return html`<div class="wrap"><div class="head"><slot name="back"></slot><div class="text"><h1>${this.heading}</h1><div class="sub"><slot></slot></div></div><div class="action"><slot name="action"></slot></div></div></div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-page-head': OpPageHead }
}
