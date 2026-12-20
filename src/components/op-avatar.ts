import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/** A round tile with the first letter of a name. */
@customElement('op-avatar')
export class OpAvatar extends LitElement {
    static styles = [tokens, css`
        :host { align-items: center; background: var(--op-navy); border-radius: 50%; color: var(--op-white); display: inline-flex; flex: none; font: 700 13px var(--op-font-text); height: 26px; justify-content: center; text-transform: uppercase; width: 26px; }
    `];

    @property() name = '';

    render() { return html`<span aria-hidden="true">${this.name.charAt(0)}</span>`; }
}

declare global {
    interface HTMLElementTagNameMap { 'op-avatar': OpAvatar }
}
