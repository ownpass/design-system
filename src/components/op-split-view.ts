import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A list on the left and its detail on the right. Under 860px only one shows: the list, or the detail when `open` is set.
 * It sits inside `op-app-shell` and uses its top bar height.
 *
 * @slot list - The list pane.
 * @slot detail - The detail pane.
 */
@customElement('op-split-view')
export class OpSplitView extends LitElement {
    static styles = [tokens, css`
        :host { align-items: start; display: grid; grid-template-columns: minmax(260px, 340px) 1fr; min-height: calc(100vh - var(--op-shell-top, 0px)); }
        .list { border-right: 1px solid var(--op-line); display: flex; flex-direction: column; height: calc(100vh - var(--op-shell-top, 0px)); min-height: 0; position: sticky; top: var(--op-shell-top, 0px); }
        .detail { box-sizing: border-box; min-width: 0; padding: 32px 40px; }
        ::slotted([slot=detail]) { max-width: 620px; }
        @media (max-width: 860px) {
            :host { display: block; min-height: 0; }
            .list { border: 0; height: auto; position: static; }
            .detail { padding: 16px; }
            :host(:not([open])) .detail, :host([open]) .list { display: none; }
        }
    `];

    render() {
        return html`<div class="list"><slot name="list"></slot></div><div class="detail"><slot name="detail"></slot></div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-split-view': OpSplitView }
}
