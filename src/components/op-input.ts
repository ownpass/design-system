import { css, html, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emit } from '../events.js';
import { OpField } from '../form-control.js';

/**
 * A labelled text field that takes part in a form.
 *
 * @fires op-input - On every keystroke. `detail.value` holds the text.
 * @fires op-change - When the field loses focus after a change. `detail.value` holds the text.
 */
@customElement('op-input')
export class OpInput extends OpField {
    static styles = [...OpField.styles, css`
        :host([search]) .control {
            background: var(--op-white) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%23586179' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='7' cy='7' r='5'/%3E%3Cpath d='m11 11 4 4'/%3E%3C/svg%3E") no-repeat 12px center;
            padding-left: 38px;
        }
    `];

    @property() type: 'text' | 'password' | 'email' | 'url' | 'search' | 'tel' | 'number' = 'text';
    @property() placeholder = '';
    @property() autocomplete = '';
    @property() inputmode = '';
    @property() pattern = '';
    @property({ type: Number }) minlength?: number;
    @property({ type: Number }) maxlength?: number;
    /** Draws a magnifying glass at the start, for a search box. */
    @property({ type: Boolean, reflect: true }) search = false;
    /** Shows the value in the mono font, for codes and keys. */
    @property({ type: Boolean }) mono = false;

    @query('input') protected input!: HTMLInputElement;
    protected get control() { return this.input ?? null; }

    render() {
        return html`<div class="field">${this.label ? this.renderLabel() : nothing}
            <input id="control" class="control ${this.mono ? 'mono' : ''}" .value=${this.value} type=${this.type} name=${this.name || nothing}
                placeholder=${this.placeholder || nothing} autocomplete=${(this.autocomplete || nothing) as string} inputmode=${(this.inputmode || nothing) as string}
                pattern=${this.pattern || nothing} minlength=${this.minlength ?? nothing} maxlength=${this.maxlength ?? nothing}
                ?required=${this.required} ?disabled=${this.disabled} aria-invalid=${this.error ? 'true' : 'false'}
                aria-describedby=${this.describedBy} @input=${this.#input} @change=${this.#change} @keydown=${this.submitOnEnter}>
            ${this.renderNote()}</div>`;
    }

    #input(e: Event) {
        this.value = (e.target as HTMLInputElement).value;
        emit(this, 'op-input', { value: this.value });
    }

    #change() { emit(this, 'op-change', { value: this.value }); }
}

declare global {
    interface HTMLElementTagNameMap { 'op-input': OpInput }
}
