import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * What is shown when there is nothing yet.
 *
 * @slot - An explanation.
 * @slot action - An optional button.
 */
@customElement('op-empty')
export class OpEmpty extends LitElement {
    static styles = [tokens, css`
        :host { color: var(--op-muted); display: block; font: 400 15px/1.5 var(--op-font-text); text-align: center; }
        .box { padding: 40px 20px; }
        strong { color: var(--op-navy); display: block; font-size: 17px; margin-bottom: 4px; }
        .action { margin-top: 12px; }
    `];

    @property() heading = '';

    render() {
        return html`<div class="box">${this.heading ? html`<strong>${this.heading}</strong>` : ''}<slot></slot><div class="action"><slot name="action"></slot></div></div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-empty': OpEmpty }
}
