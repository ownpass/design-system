import { css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { emit } from '../events.js';
import { OpField } from '../form-control.js';

/**
 * A field for a secret: hidden until the user chooses Show. Single line by default, a box with a bar when `multiline`.
 * It never generates anything itself: the Generate button fires an event and the app sets the value.
 *
 * @fires op-input - On every keystroke. `detail.value` holds the text.
 * @fires op-change - When the field loses focus after a change.
 * @fires op-generate - When Generate is chosen. Set `value` in response.
 * @fires op-reveal - When Show or Hide is chosen. `detail.shown` tells which.
 */
@customElement('op-secret-input')
export class OpSecretInput extends OpField {
    static styles = [...OpField.styles, css`
        .frame { background: var(--op-white); border: 1px solid var(--op-border-control); border-radius: var(--op-radius-control); overflow: hidden; }
        .frame:focus-within { outline: 2px solid var(--op-green-dark); outline-offset: 1px; }
        .frame.invalid { border-color: var(--op-red); }
        .line { align-items: center; display: flex; gap: 14px; padding-right: 12px; }
        .frame .control { border: 0; border-radius: 0; outline: 0; }
        .line .control { flex: 1; min-width: 0; }
        textarea.control { display: block; min-height: 110px; resize: vertical; }
        .bar { align-items: center; background: var(--op-line); display: flex; font-size: 13px; justify-content: space-between; padding: 6px 12px; }
        .state { color: var(--op-muted); }
        .link { background: none; border: 0; color: var(--op-green-dark); cursor: pointer; font: 600 13px var(--op-font-text); padding: 2px 0; }
        .link:hover { text-decoration: underline; }
        .link:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
        .link + .link { border-left: 1px solid var(--op-border-control); padding-left: 14px; }
        .masked textarea { filter: blur(6px); }
        @supports (-webkit-text-security: disc) {
            .masked textarea { -webkit-text-security: disc; filter: none; }
        }
    `];

    @property({ type: Boolean }) multiline = false;
    /** Offers a Generate button, for new passwords. */
    @property({ type: Boolean }) generate = false;
    @property() placeholder = '';
    @property() autocomplete = 'off';
    @state() private shown = false;

    @query('.control') protected field!: HTMLInputElement | HTMLTextAreaElement;
    protected get control() { return this.field ?? null; }

    render() {
        const toggle = html`<button type="button" class="link" aria-pressed=${this.shown ? 'true' : 'false'} @click=${this.#toggle}>${this.shown ? 'Hide' : 'Show'}</button>`;
        const common = { invalid: this.error ? 'true' : 'false' };

        return html`<div class="field">${this.label ? this.renderLabel() : nothing}
            <div class="frame ${this.error ? 'invalid' : ''} ${this.multiline && !this.shown ? 'masked' : ''}">
                ${this.multiline ? html`
                    <div class="bar"><span class="state">${this.shown ? 'Visible' : 'Hidden'}</span>${toggle}</div>
                    <textarea id="control" class="control mono" .value=${this.value} name=${this.name || nothing} ?required=${this.required} ?disabled=${this.disabled}
                        autocomplete="off" spellcheck="false" aria-invalid=${common.invalid} aria-describedby=${this.describedBy}
                        @input=${this.#input} @change=${this.#change}></textarea>`
                : html`
                    <div class="line">
                        <input id="control" class="control mono" .value=${this.value} type=${this.shown ? 'text' : 'password'} name=${this.name || nothing}
                            placeholder=${this.placeholder || nothing} autocomplete=${this.autocomplete} spellcheck="false" ?required=${this.required} ?disabled=${this.disabled}
                            aria-invalid=${common.invalid} aria-describedby=${this.describedBy} @input=${this.#input} @change=${this.#change} @keydown=${this.submitOnEnter}>
                        ${toggle}
                        ${this.generate ? html`<button type="button" class="link" @click=${() => emit(this, 'op-generate')}>Generate</button>` : nothing}
                    </div>`}
            </div>
            ${this.renderNote()}</div>`;
    }

    #toggle() {
        this.shown = !this.shown;
        emit(this, 'op-reveal', { shown: this.shown });
    }

    #input(e: Event) {
        this.value = (e.target as HTMLInputElement).value;
        emit(this, 'op-input', { value: this.value });
    }

    #change() { emit(this, 'op-change', { value: this.value }); }
}

declare global {
    interface HTMLElementTagNameMap { 'op-secret-input': OpSecretInput }
}
