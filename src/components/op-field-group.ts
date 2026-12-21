import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A set of related controls under one legend, such as a list of checkboxes. Screen readers read the
 * legend before each control.
 *
 * @slot - The controls.
 */
@customElement('op-field-group')
export class OpFieldGroup extends LitElement {
    static styles = [tokens, css`
        :host { color: var(--op-navy); display: block; font: 400 15px/1.5 var(--op-font-text); }
        fieldset { border: 0; margin: 0; min-width: 0; padding: 0; }
        legend { font-weight: 500; margin-bottom: 4px; padding: 0; }
        .hint { color: var(--op-muted); font-size: 14px; line-height: 1.4; margin: 0 0 8px; }
        .body { display: grid; gap: 4px; }
        :host([columns]) .body { gap: 10px; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); }
    `];

    @property() legend = '';
    @property() hint = '';
    /** Lays the controls out in a grid, for tiles. */
    @property({ type: Boolean, reflect: true }) columns = false;

    render() {
        return html`<fieldset aria-describedby=${this.hint ? 'hint' : (undefined as unknown as string)}><legend>${this.legend}</legend>
            ${this.hint ? html`<p class="hint" id="hint">${this.hint}</p>` : nothing}<div class="body"><slot></slot></div></fieldset>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-field-group': OpFieldGroup }
}
