import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { tokens } from '../tokens.js';
import './op-icon-button.js';

/**
 * A button with three dots that opens a list of actions. Put buttons or links in it. Mark a destructive one with `danger`.
 * The list closes on a choice, on Escape and on a click outside.
 *
 * @slot - The actions.
 */
@customElement('op-menu')
export class OpMenu extends LitElement {
    static styles = [tokens, css`
        :host { display: inline-block; }
        .anchor { position: relative; }
        .list {
            background: var(--op-white); border: 1px solid var(--op-line); border-radius: 10px; box-shadow: 0 8px 28px rgba(0, 38, 62, 0.18); display: flex; flex-direction: column;
            gap: 2px; min-width: 160px; padding: 6px; position: absolute; right: 0; top: calc(100% + 6px); z-index: 10;
        }
        .list[hidden] { display: none; }
        /* Padding and margin are !important: a page reset such as "* { padding: 0 }" would otherwise beat ::slotted. */
        ::slotted(button), ::slotted(a) {
            background: none; border: 0; border-radius: 6px; box-sizing: border-box; color: var(--op-navy); cursor: pointer; display: block; font: 500 15px var(--op-font-text);
            padding: 10px 12px !important; text-align: left; text-decoration: none; width: 100%;
        }
        ::slotted(button:hover), ::slotted(a:hover) { background: var(--op-porcelain); }
        ::slotted([danger]) { border-radius: 0 0 6px 6px; border-top: 1px solid var(--op-line); color: var(--op-red); margin-top: 4px !important; padding-top: 12px !important; }
    `];

    @property() label = 'More actions';
    @state() private opened = false;

    connectedCallback(): void {
        super.connectedCallback();
        document.addEventListener('click', this.#outside);
    }

    disconnectedCallback(): void {
        document.removeEventListener('click', this.#outside);
        super.disconnectedCallback();
    }

    render() {
        return html`<div class="anchor"><op-icon-button small icon="dots" label=${this.label} .pressed=${this.opened} @click=${() => { this.opened = !this.opened; }}></op-icon-button>
            <div class="list" role="menu" ?hidden=${!this.opened} @click=${() => { this.opened = false; }} @keydown=${this.#key}><slot></slot></div></div>`;
    }

    #outside = (e: Event) => {
        if (this.opened && !e.composedPath().includes(this)) this.opened = false;
    };

    #key(e: KeyboardEvent) {
        if (e.key === 'Escape') this.opened = false;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-menu': OpMenu }
}
