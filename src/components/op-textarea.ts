import { css, html, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emit } from '../events.js';
import { OpField } from '../form-control.js';

/**
 * A labelled multi-line field that takes part in a form.
 *
 * @fires op-input - On every keystroke. `detail.value` holds the text.
 * @fires op-change - When the field loses focus after a change. `detail.value` holds the text.
 */
@customElement('op-textarea')
export class OpTextarea extends OpField {
    static styles = [...OpField.styles, css`textarea { display: block; min-height: 150px; resize: vertical; }`];

    @property() placeholder = '';
    @property({ type: Number }) rows?: number;
    @property({ type: Boolean }) mono = false;

    @query('textarea') protected area!: HTMLTextAreaElement;
    protected get control() { return this.area ?? null; }

    render() {
        return html`<div class="field">${this.label ? this.renderLabel() : nothing}
            <textarea id="control" class="control ${this.mono ? 'mono' : ''}" .value=${this.value} name=${this.name || nothing}
                placeholder=${this.placeholder || nothing} rows=${this.rows ?? nothing} ?required=${this.required} ?disabled=${this.disabled}
                aria-invalid=${this.error ? 'true' : 'false'} aria-describedby=${this.describedBy} @input=${this.#input} @change=${this.#change}></textarea>
            ${this.renderNote()}</div>`;
    }

    #input(e: Event) {
        this.value = (e.target as HTMLTextAreaElement).value;
        emit(this, 'op-input', { value: this.value });
    }

    #change() { emit(this, 'op-change', { value: this.value }); }
}

declare global {
    interface HTMLElementTagNameMap { 'op-textarea': OpTextarea }
}
