import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * One line of a detail view: a name, a value and tools. Rows stack with a rule between them.
 * On a narrow screen the value sits under the name and the tools stay at the end.
 *
 * @slot - The value.
 * @slot tools - Buttons for this value, such as Show or Copy.
 */
@customElement('op-data-row')
export class OpDataRow extends LitElement {
    static styles = [tokens, css`
        :host { border-top: 1px solid var(--op-line); color: var(--op-navy); display: block; font: 400 15px/1.5 var(--op-font-text); }
        .row { padding: 14px 0; }
        .row { align-items: center; display: flex; flex-wrap: wrap; gap: 12px; }
        .name { color: var(--op-muted); width: 100px; }
        .value { flex: 1; min-width: 160px; overflow-wrap: anywhere; }
        .tools { align-items: center; display: flex; flex: none; gap: 4px; }
        :host([long]) .value { white-space: pre-wrap; }
        @container (max-width: 420px) {
            .row { column-gap: 12px; display: grid; grid-template-columns: minmax(0, 1fr) auto; row-gap: 2px; }
            .name { font-size: 13px; grid-column: 1; width: auto; }
            .value { grid-column: 1; min-width: 0; }
            .tools { grid-column: 2; grid-row: 1 / span 2; }
        }
        :host { container-type: inline-size; }
    `];

    @property() label = '';
    /** Keeps line breaks in the value, for notes. */
    @property({ type: Boolean, reflect: true }) long = false;

    render() {
        return html`<div class="row" role="group" aria-label=${this.label}><span class="name">${this.label}</span><span class="value"><slot></slot></span><span class="tools"><slot name="tools"></slot></span></div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-data-row': OpDataRow }
}
