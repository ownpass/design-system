import { css, html } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emit } from '../events.js';
import { OpFormControl } from '../form-control.js';
import { tokens } from '../tokens.js';

/**
 * A checkbox drawn as a tile with a sample, such as "abc" for lowercase letters. In a form it submits
 * `value` (default "on") while checked.
 *
 * @slot - The label.
 * @slot sample - The sample, in the monospace face.
 * @fires op-change - When toggled. `detail.checked` holds the new state.
 */
@customElement('op-choice-tile')
export class OpChoiceTile extends OpFormControl {
    static styles = [tokens, css`
        :host { display: block; font: 500 15px/1.5 var(--op-font-text); color: var(--op-navy); }
        label { background: var(--op-white); border: 1px solid var(--op-border-control); border-radius: 10px; box-sizing: border-box; cursor: pointer; display: grid; grid-template-columns: 1fr auto; height: 100%; padding: 12px; row-gap: 6px; }
        label:has(:checked) { background: var(--op-green-tint); border-color: var(--op-green-dark); }
        label:has(:focus-visible) { outline: var(--op-focus-ring); outline-offset: 2px; }
        input { accent-color: var(--op-green-dark); grid-column: 2; grid-row: 1; height: 17px; margin: 0; width: 17px; }
        .sample { color: var(--op-muted); font: 500 22px var(--op-font-mono); grid-column: 1; grid-row: 1; }
        label:has(:checked) .sample { color: var(--op-navy); }
        .label { grid-column: 1 / -1; }
        :host([disabled]) label { cursor: default; opacity: 0.5; }
    `];

    @property({ type: Boolean, reflect: true }) checked = false;
    @property() value = 'on';
    @query('input') protected input!: HTMLInputElement;
    protected get control() { return this.input ?? null; }

    protected formValue(): string | null { return this.checked ? this.value : null; }

    formResetCallback(): void { this.checked = this.hasAttribute('checked'); }

    render() {
        return html`<label><input type="checkbox" .checked=${this.checked} ?disabled=${this.disabled} @change=${this.#change}>
            <span class="sample" aria-hidden="true"><slot name="sample"></slot></span><span class="label"><slot></slot></span></label>`;
    }

    #change(e: Event) {
        this.checked = (e.target as HTMLInputElement).checked;
        emit(this, 'op-change', { checked: this.checked });
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-choice-tile': OpChoiceTile }
}
