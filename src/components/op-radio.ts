import { css, html } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emit } from '../events.js';
import { OpFormControl } from '../form-control.js';
import { tokens } from '../tokens.js';

/**
 * A radio button with its label. Radios with the same `name` in the same form or tree work as a group:
 * choosing one clears the others, and the arrow keys move between them. In a form it submits `value` while checked.
 *
 * @slot - The label.
 * @fires op-change - When this radio becomes the chosen one. `detail.value` holds its value.
 */
@customElement('op-radio')
export class OpRadio extends OpFormControl {
    static styles = [tokens, css`
        :host { display: block; font: 400 15px/1.5 var(--op-font-text); color: var(--op-navy); }
        label { align-items: center; cursor: pointer; display: flex; gap: 8px; }
        input { accent-color: var(--op-green-dark); flex: none; height: 17px; margin: 0; width: 17px; }
        input:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
        :host([disabled]) label { cursor: default; opacity: 0.5; }
    `];

    @property({ type: Boolean, reflect: true }) checked = false;
    @query('input') protected input!: HTMLInputElement;
    protected get control() { return this.input ?? null; }

    protected formValue(): string | null { return this.checked ? this.value : null; }

    formResetCallback(): void { this.checked = this.hasAttribute('checked'); }

    /** The radios of this group, in document order. */
    private get group(): OpRadio[] {
        const root = (this.form ?? this.getRootNode()) as ParentNode;
        if (!this.name) return [this];

        return [...root.querySelectorAll<OpRadio>('op-radio')].filter((r) => r.name === this.name);
    }

    protected willUpdate(changed: Map<string, unknown>): void {
        if (changed.has('checked') && this.checked) {
            for (const other of this.group) if (other !== this) other.checked = false;
        }
    }

    render() {
        const group = this.group;
        const tabbable = this.checked || (!group.some((r) => r.checked) && group[0] === this);

        return html`<label><input type="radio" .checked=${this.checked} tabindex=${tabbable ? 0 : -1} ?required=${this.required} ?disabled=${this.disabled}
            @change=${this.#change} @keydown=${this.#key}><span><slot></slot></span></label>`;
    }

    #change() {
        this.checked = true;
        emit(this, 'op-change', { value: this.value });
    }

    #key(e: KeyboardEvent) {
        const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        const group = this.group.filter((r) => !r.disabled);
        const next = group[(group.indexOf(this) + step + group.length) % group.length];
        if (!next || next === this) return;
        e.preventDefault();
        next.checked = true;
        next.focus();
        emit(next, 'op-change', { value: next.value });
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-radio': OpRadio }
}
