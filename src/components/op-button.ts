import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * A button. Presentational: it renders and forwards the native click, nothing more.
 *
 * @slot - The label.
 */
@customElement('op-button')
export class OpButton extends LitElement {
    static styles = [tokens, css`
        :host { display: inline-block; }
        :host([block]) { display: block; }
        button {
            background: var(--op-green-dark); border: 1px solid var(--op-green-dark); border-radius: var(--op-radius-control);
            color: var(--op-white); cursor: pointer; font: 500 15px/1 var(--op-font-text); min-height: 40px;
            padding: 0 16px; white-space: nowrap; width: 100%;
        }
        button:hover:not(:disabled) { filter: brightness(1.12); }
        button:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
        button:disabled { cursor: not-allowed; opacity: 0.5; }
        :host([variant=quiet]) button { background: var(--op-white); border-color: var(--op-border-control); color: var(--op-navy); }
        :host([variant=danger]) button { background: transparent; border-color: transparent; color: var(--op-red); }
        :host([variant=danger]) button:hover:not(:disabled) { border-color: var(--op-red); filter: none; }
    `];

    @property({ reflect: true }) variant: 'primary' | 'quiet' | 'danger' = 'primary';
    @property({ type: Boolean, reflect: true }) disabled = false;
    @property({ type: Boolean, reflect: true }) block = false;
    /** Passed to the inner button. A host form is not submitted from here, so listen for click and decide in the app. */
    @property() type: 'button' | 'submit' = 'button';

    render() {
        return html`<button part="button" type=${this.type} ?disabled=${this.disabled}><slot></slot></button>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-button': OpButton }
}
