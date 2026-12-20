import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A labelled text field. Value in through the property, value out through the `op-input` event.
 *
 * @fires op-input - On every keystroke. `detail.value` holds the text.
 * @fires op-change - When the field loses focus after a change. `detail.value` holds the text.
 */
@customElement('op-input')
export class OpInput extends LitElement {
    static styles = [tokens, css`
        :host { display: block; margin-bottom: 16px; }
        label { display: block; font: 500 15px/1.5 var(--op-font-text); margin-bottom: 4px; }
        input {
            background: var(--op-white); border: 1px solid var(--op-border-control); border-radius: var(--op-radius-control);
            box-sizing: border-box; color: var(--op-navy); font: 400 15px/1.5 var(--op-font-text); min-height: 42px;
            padding: 8px 12px; width: 100%;
        }
        input.secret { font-family: var(--op-font-mono); }
        input:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
        input:disabled { background: var(--op-porcelain); color: var(--op-muted); }
        input[aria-invalid=true] { border-color: var(--op-red); }
        .error { color: var(--op-red); font: 400 14px/1.4 var(--op-font-text); margin-top: 4px; }
        .hint { color: var(--op-muted); font: 400 14px/1.4 var(--op-font-text); margin-top: 4px; }
    `];

    @property() label = '';
    @property() value = '';
    @property() type: 'text' | 'password' | 'email' | 'url' | 'search' = 'text';
    @property() placeholder = '';
    @property() hint = '';
    @property() error = '';
    @property({ type: Boolean }) disabled = false;
    /** Shows the value in the mono font, for passwords and codes. */
    @property({ type: Boolean }) secret = false;

    render() {
        return html`
            <label for="field">${this.label}</label>
            <input id="field" class=${this.secret ? 'secret' : ''} .value=${this.value} type=${this.type}
                placeholder=${this.placeholder || nothing} ?disabled=${this.disabled}
                aria-invalid=${this.error ? 'true' : 'false'} aria-describedby=${this.error || this.hint ? 'note' : nothing}
                @input=${this.#input} @change=${this.#change}>
            ${this.error ? html`<div id="note" class="error" role="alert">${this.error}</div>`
                : this.hint ? html`<div id="note" class="hint">${this.hint}</div>` : nothing}
        `;
    }

    #input(e: Event) {
        this.value = (e.target as HTMLInputElement).value;
        this.dispatchEvent(new CustomEvent('op-input', { detail: { value: this.value }, bubbles: true, composed: true }));
    }

    #change() {
        this.dispatchEvent(new CustomEvent('op-change', { detail: { value: this.value }, bubbles: true, composed: true }));
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-input': OpInput }
}
