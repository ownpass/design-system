import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A number with a caption. As a `plate` it is a wide green banner for the main figure of a page, such as
 * how many items an import will add. As a `tile` it is a small card, optionally with an icon, for a breakdown.
 *
 * @slot - The caption under the number, or next to it on a plate.
 * @slot icon - A tile icon, for the `tile` look.
 */
@customElement('op-stat')
export class OpStat extends LitElement {
    static styles = [tokens, css`
        :host { color: var(--op-navy); display: block; font: 400 15px/1.5 var(--op-font-text); }
        .stat { align-items: center; display: flex; gap: 20px; }
        :host([look=plate]) .stat { background: var(--op-green); border-radius: var(--op-radius-panel); padding: 20px 24px; }
        :host([look=tile]) .stat { border: 1px solid var(--op-line); border-radius: var(--op-radius-card); gap: 12px; padding: 12px 14px; }
        .icon { align-items: center; background: var(--op-green-tint); border-radius: 10px; color: var(--op-green-dark); display: none; flex: none; font-size: 26px; height: 44px; justify-content: center; width: 44px; }
        :host([has-icon]) .icon { display: flex; }
        .value { font: 700 22px/1.1 var(--op-font-display); font-variant-numeric: tabular-nums; }
        :host([look=plate]) .value { font-size: 52px; line-height: 1; }
        .caption { min-width: 0; overflow-wrap: anywhere; }
        :host([look=tile]) .caption { color: var(--op-muted); display: block; }
        :host([look=tile]) .text { align-items: baseline; display: grid; }
    `];

    @property() value = '';
    @property({ reflect: true }) look: 'plate' | 'tile' = 'tile';
    @property({ type: Boolean, reflect: true, attribute: 'has-icon' }) hasIcon = false;

    render() {
        return html`<div class="stat"><span class="icon"><slot name="icon" @slotchange=${(e: Event) => { this.hasIcon = (e.target as HTMLSlotElement).assignedNodes().length > 0; }}></slot></span>
            ${this.look === 'plate'
                ? html`<span class="value">${this.value}</span><span class="caption"><slot></slot></span>`
                : html`<span class="text"><span class="value">${this.value}</span><span class="caption"><slot></slot></span></span>`}</div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-stat': OpStat }
}
