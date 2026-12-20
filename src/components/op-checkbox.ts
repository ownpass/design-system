import { css, html } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emit } from '../events.js';
import { OpFormControl } from '../form-control.js';
import { tokens } from '../tokens.js';

/**
 * A checkbox with its label. In a form it submits `value` (default "on") while checked.
 *
 * @slot - The label.
 * @fires op-change - When toggled. `detail.checked` holds the new state.
 */
@customElement('op-checkbox')
export class OpCheckbox extends OpFormControl {
    static styles = [tokens, css`
        :host { display: block; font: 400 15px/1.5 var(--op-font-text); color: var(--op-navy); }
        .field { margin-bottom: 8px; }
        label { align-items: center; cursor: pointer; display: flex; gap: 8px; }
        input { accent-color: var(--op-green-dark); flex: none; height: 17px; margin: 0; width: 17px; }
        input:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
        :host([disabled]) label { cursor: default; opacity: 0.5; }
        small { color: var(--op-muted); display: block; font-size: 13px; }
    `];

    @property({ type: Boolean, reflect: true }) checked = false;
    @property() value = 'on';
    @query('input') protected input!: HTMLInputElement;
    protected get control() { return this.input ?? null; }

    protected formValue(): string | null { return this.checked ? this.value : null; }

    formResetCallback(): void { this.checked = this.hasAttribute('checked'); }

    render() {
        return html`<div class="field"><label><input type="checkbox" .checked=${this.checked} ?required=${this.required} ?disabled=${this.disabled} @change=${this.#change}>
            <span><slot></slot><small><slot name="hint"></slot></small></span></label></div>`;
    }

    #change(e: Event) {
        this.checked = (e.target as HTMLInputElement).checked;
        emit(this, 'op-change', { checked: this.checked });
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-checkbox': OpCheckbox }
}
