import { css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emit } from '../events.js';
import { OpField } from '../form-control.js';

export type OpOption = string | { value: string; label: string };

/**
 * A labelled drop-down that takes part in a form. The options come in as a property, because
 * options inside a shadow root cannot be slotted.
 *
 * @fires op-change - When the choice changes. `detail.value` holds the new value.
 */
@customElement('op-select')
export class OpSelect extends OpField {
    static styles = [...OpField.styles, css`
        select {
            appearance: none; padding-right: 40px;
            background: var(--op-white) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%2300263e' stroke-width='2'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5'/%3E%3C/svg%3E") no-repeat right 14px center;
        }
    `];

    @property({ attribute: false }) options: OpOption[] = [];
    /** Adds an empty first choice. */
    @property({ type: Boolean }) blank = false;

    @query('select') protected select!: HTMLSelectElement;
    protected get control() { return this.select ?? null; }

    private get choices(): { value: string; label: string }[] {
        const list = this.options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
        // A stored value that is no longer on offer stays selectable, so opening an item does not change it.
        if (this.value && !list.some((o) => o.value === this.value)) list.push({ value: this.value, label: this.value });

        return list;
    }

    protected willUpdate(changed: PropertyValues): void {
        if (!this.blank && !this.value && this.options.length && (changed.has('options') || changed.has('value'))) {
            const first = this.options[0];
            this.value = typeof first === 'string' ? first : first?.value ?? '';
        }
    }

    render() {
        return html`<div class="field">${this.label ? this.renderLabel() : nothing}
            <select id="control" class="control" name=${this.name || nothing} ?required=${this.required} ?disabled=${this.disabled}
                aria-invalid=${this.error ? 'true' : 'false'} aria-describedby=${this.describedBy} @change=${this.#change}>
                ${this.blank ? html`<option value=""></option>` : nothing}
                ${this.choices.map((o) => html`<option value=${o.value} ?selected=${o.value === this.value}>${o.label}</option>`)}
            </select>
            ${this.renderNote()}</div>`;
    }

    #change(e: Event) {
        this.value = (e.target as HTMLSelectElement).value;
        emit(this, 'op-change', { value: this.value });
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-select': OpSelect }
}
