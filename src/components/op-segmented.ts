import { css, html } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emit } from '../events.js';
import { OpFormControl } from '../form-control.js';
import { tokens } from '../tokens.js';

/**
 * A group of mutually exclusive choices drawn as one pill, like the generator's Password and Passphrase.
 *
 * @fires op-change - When the choice changes. `detail.value` holds the new value.
 */
@customElement('op-segmented')
export class OpSegmented extends OpFormControl {
    static styles = [tokens, css`
        :host { display: inline-block; font: 400 15px/1.5 var(--op-font-text); }
        fieldset { background: var(--op-porcelain); border: 0; border-radius: 10px; display: inline-flex; gap: 4px; margin: 0; min-width: 0; padding: 4px; }
        legend { clip-path: inset(50%); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
        label { cursor: pointer; }
        input { clip-path: inset(50%); height: 1px; overflow: hidden; position: absolute; width: 1px; }
        span { border-radius: 7px; color: var(--op-muted); display: block; padding: 6px 16px; }
        :checked + span { background: var(--op-navy); color: var(--op-white); }
        :focus-visible + span { outline: var(--op-focus-ring); outline-offset: 1px; }
    `];

    @property({ attribute: false }) options: { value: string; label: string }[] = [];
    /** The accessible name of the group. */
    @property() label = '';
    @query('input') protected first!: HTMLInputElement;
    protected get control() { return this.first ?? null; }

    render() {
        return html`<fieldset ?disabled=${this.disabled}><legend>${this.label}</legend>
            ${this.options.map((o) => html`<label><input type="radio" name="choice" .value=${o.value} .checked=${o.value === this.value} @change=${this.#change}><span>${o.label}</span></label>`)}
        </fieldset>`;
    }

    #change(e: Event) {
        this.value = (e.target as HTMLInputElement).value;
        emit(this, 'op-change', { value: this.value });
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-segmented': OpSegmented }
}
