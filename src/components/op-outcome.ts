import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';
import './op-icon.js';

/**
 * The end of a task: a round status mark, a heading and a line of text. Done is green with a check,
 * partial is amber with an exclamation mark.
 *
 * @slot - The text under the heading.
 * @slot action - Buttons.
 */
@customElement('op-outcome')
export class OpOutcome extends LitElement {
    static styles = [tokens, css`
        :host { color: var(--op-navy); display: block; font: 400 15px/1.5 var(--op-font-text); text-align: center; }
        .seal { align-items: center; background: var(--op-green); border-radius: 50%; color: var(--op-navy); display: inline-flex; font-size: 36px; height: 72px; justify-content: center; margin-bottom: 14px; width: 72px; }
        :host([status=partial]) .seal { background: var(--op-amber-tint); color: var(--op-amber); font: 700 36px var(--op-font-display); }
        h2 { font: 700 24px/1.2 var(--op-font-display); margin: 0 0 6px; }
        .text { color: var(--op-muted); }
        .actions { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 20px; }
        .actions:not(:has(*)) { display: none; }
    `];

    @property() heading = '';
    @property({ reflect: true }) status: 'done' | 'partial' = 'done';

    render() {
        return html`<span class="seal" aria-hidden="true">${this.status === 'partial' ? '!' : html`<op-icon name="check"></op-icon>`}</span>
            <h2 role="status">${this.heading}</h2><div class="text"><slot></slot></div><div class="actions"><slot name="action"></slot></div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-outcome': OpOutcome }
}
