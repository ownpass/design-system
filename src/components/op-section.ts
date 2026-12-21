import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A titled part of a page: a heading, an optional line of explanation, an optional action and the content.
 *
 * @slot - The content.
 * @slot description - A line under the heading. `description` does the same for plain text.
 * @slot action - A button at the end of the heading, such as "Add".
 */
@customElement('op-section')
export class OpSection extends LitElement {
    static styles = [tokens, css`
        :host { color: var(--op-navy); display: block; font: 400 15px/1.5 var(--op-font-text); margin-top: 28px; }
        .head { align-items: center; display: flex; gap: 12px; justify-content: space-between; }
        h2 { font: 700 18px/1.3 var(--op-font-display); margin: 0; }
        .description { color: var(--op-muted); margin: 4px 0 0; }
        .body { margin-top: 12px; }
    `];

    @property() heading = '';
    @property() description = '';

    render() {
        return html`<div class="head"><h2>${this.heading}</h2><slot name="action"></slot></div>
            <p class="description">${this.description}<slot name="description"></slot></p>
            <div class="body"><slot></slot></div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-section': OpSection }
}
