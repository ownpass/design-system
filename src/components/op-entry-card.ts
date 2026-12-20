import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';
import './op-icon.js';

/**
 * A vault entry in a list: icon, title, a line of detail and an optional type label.
 *
 * @slot icon - Overrides `icon` with your own svg or img. It sits in a tinted tile.
 * @fires op-select - When the card is activated by click or keyboard. `detail.id` holds the `entryId`.
 */
@customElement('op-entry-card')
export class OpEntryCard extends LitElement {
    static styles = [tokens, css`
        :host { display: block; }
        button {
            align-items: center; background: var(--op-white); border: 1px solid var(--op-line); border-radius: var(--op-radius-card);
            color: var(--op-navy); cursor: pointer; display: flex; font: 400 15px/1.5 var(--op-font-text); gap: 14px;
            padding: 12px 16px; text-align: left; width: 100%;
        }
        button:hover { border-color: var(--op-green-dark); box-shadow: var(--op-shadow-card); }
        button:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
        :host([selected]) button { border-color: var(--op-green-dark); box-shadow: 0 0 0 2px var(--op-green-tint); }
        .icon {
            align-items: center; background: var(--op-green-tint); border-radius: 10px; color: var(--op-green-dark);
            display: flex; flex: none; height: 44px; justify-content: center; width: 44px;
        }
        .text { flex: 1; min-width: 0; }
        strong, small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        small { color: var(--op-muted); font-size: 14px; }
        .type { color: var(--op-muted); flex: none; font-size: 13px; }
    `];

    @property() entryId = '';
    @property() heading = '';
    @property() detail = '';
    @property() type = '';
    /** A name from the icon set, such as `login` or `wifi`. */
    @property() icon = 'generic';
    @property({ type: Boolean, reflect: true }) selected = false;

    render() {
        return html`
            <button type="button" aria-pressed=${this.selected ? 'true' : 'false'} @click=${this.#select}>
                <span class="icon"><slot name="icon"><op-icon name=${this.icon} size="26"></op-icon></slot></span>
                <span class="text">
                    <strong>${this.heading}</strong>
                    ${this.detail ? html`<small>${this.detail}</small>` : nothing}
                </span>
                ${this.type ? html`<span class="type">${this.type}</span>` : nothing}
            </button>
        `;
    }

    #select() {
        this.dispatchEvent(new CustomEvent('op-select', { detail: { id: this.entryId }, bubbles: true, composed: true }));
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-entry-card': OpEntryCard }
}
