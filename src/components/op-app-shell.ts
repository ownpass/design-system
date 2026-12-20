import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * The frame of the signed-in app: a navy top bar, a green sidebar and the page. Under 860px the sidebar becomes a bar at the bottom.
 * Mark a child `desktop-only` or `mobile-only` to show it on one size only.
 *
 * @slot top - The top bar: the brand, search, buttons.
 * @slot nav - The sidebar, made of `op-nav-link` and `op-nav-heading`. The slot scrolls on its own.
 * @slot - The page.
 * @slot banner - A notice above the page.
 */
@customElement('op-app-shell')
export class OpAppShell extends LitElement {
    static styles = [tokens, css`
        :host { --op-shell-top: 68px; color: var(--op-navy); display: grid; font: 400 15px/1.5 var(--op-font-text); grid-template: var(--op-shell-top) 1fr / 208px 1fr; min-height: 100vh; }
        .top { align-items: center; background: var(--op-navy); color: var(--op-white); display: flex; gap: 16px; grid-column: 1 / -1; padding: 0 20px; position: sticky; top: 0; z-index: 3; }
        .nav { align-self: start; box-sizing: border-box; background: var(--op-green); display: flex; flex-direction: column; gap: 2px; height: calc(100vh - var(--op-shell-top)); overflow: auto; padding: 16px 12px 8px; position: sticky; scrollbar-color: rgba(0, 38, 62, 0.4) transparent; scrollbar-width: thin; top: var(--op-shell-top); }
        main { background: var(--op-white); border-left: 1px solid var(--op-line); min-width: 0; }
        ::slotted([mobile-only]) { display: none !important; }
        @media (max-width: 860px) {
            :host { grid-template: auto 1fr / 100%; }
            main { padding-bottom: 60px; }
            .top { flex-wrap: nowrap; gap: 10px; padding: 12px 16px; position: static; }
            .nav { bottom: 0; flex-direction: row; height: 60px; left: 0; padding: 0 12px; position: fixed; right: 0; top: auto; z-index: 3; }
            main { border-left: 0; }
            ::slotted([desktop-only]) { display: none !important; }
            ::slotted([mobile-only]) { display: revert !important; }
        }
    `];

    render() {
        return html`<div class="top"><slot name="top"></slot></div><nav class="nav" aria-label="Main"><slot name="nav"></slot></nav><main><slot name="banner"></slot><slot></slot></main>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-app-shell': OpAppShell }
}
