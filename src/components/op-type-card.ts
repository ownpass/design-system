import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emit } from '../events.js';
import { tokens } from '../tokens.js';
import './op-icon.js';

/**
 * A card in the type picker: an icon, a name and a line of explanation. A link when `href` is set, a button otherwise.
 *
 * @slot - The explanation.
 * @fires op-select - When activated as a button. `detail.id` holds `typeId`.
 */
@customElement('op-type-card')
export class OpTypeCard extends LitElement {
    static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
    static styles = [tokens, css`
        :host { display: block; }
        .card {
            align-items: flex-start; background: var(--op-white); border: 1px solid var(--op-line); border-radius: var(--op-radius-card); box-sizing: border-box; color: var(--op-navy);
            cursor: pointer; display: flex; font: 400 15px/1.5 var(--op-font-text); gap: 14px; height: 100%; padding: 14px 16px; text-align: left; text-decoration: none; width: 100%;
        }
        .card:hover { border-color: var(--op-green-dark); box-shadow: var(--op-shadow-card); }
        .card:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
        :host([first]) .card { border-color: var(--op-green-dark); box-shadow: 0 0 0 2px var(--op-green-tint); }
        .icon { align-items: center; background: var(--op-green-tint); border-radius: 10px; color: var(--op-green-dark); display: flex; flex: none; font-size: 26px; height: 44px; justify-content: center; width: 44px; }
        strong { display: block; }
        small { color: var(--op-muted); display: block; font-size: 15px; line-height: 1.35; margin-top: 2px; }
        .via { color: var(--op-green-dark); font-weight: 500; }
    `];

    @property() typeId = '';
    @property() heading = '';
    @property() icon = 'generic';
    @property() href?: string;
    /** Where the type comes from when it is not built in, such as an app that offers it. */
    @property() via = '';
    /** Highlights the card, for the suggested choice. */
    @property({ type: Boolean, reflect: true }) first = false;

    render() {
        const inner = html`<span class="icon"><op-icon name=${this.icon}></op-icon></span>
            <span><strong>${this.heading}</strong><small><slot></slot>${this.via ? html` <span class="via">${this.via}</span>` : nothing}</small></span>`;

        return this.href === undefined
            ? html`<button type="button" class="card" @click=${() => emit(this, 'op-select', { id: this.typeId })}>${inner}</button>`
            : html`<a class="card" href=${this.href}>${inner}</a>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-type-card': OpTypeCard }
}
