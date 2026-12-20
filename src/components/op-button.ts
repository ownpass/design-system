import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { tokens } from '../tokens.js';

/**
 * A button, or a link that looks like one when `href` is set. It submits or resets the surrounding form
 * like a native button. Otherwise it only forwards the click.
 *
 * @slot - The label.
 * @slot icon - An optional icon before the label.
 */
@customElement('op-button')
export class OpButton extends LitElement {
    static formAssociated = true;
    static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
    static styles = [tokens, css`
        :host { display: inline-block; }
        :host([block]) { display: block; }
        :host([hidden]) { display: none; }
        .button {
            align-items: center; background: var(--op-green-dark); border: 1px solid var(--op-green-dark); border-radius: var(--op-radius-control);
            box-sizing: border-box; color: var(--op-white); cursor: pointer; display: inline-flex; font: 500 15px/1 var(--op-font-text); gap: 8px;
            justify-content: center; min-height: 40px; padding: 0 16px; text-decoration: none; white-space: nowrap; width: 100%;
        }
        .button:hover:not(:disabled) { filter: brightness(1.12); }
        .button:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
        .button:disabled, .button[aria-disabled=true] { cursor: default; opacity: 0.4; pointer-events: none; }
        :host([variant=quiet]) .button { background: var(--op-white); border-color: var(--op-border-control); color: var(--op-navy); }
        :host([variant=subtle]) .button { background: var(--op-porcelain); border-color: transparent; color: var(--op-navy); font-weight: 700; }
        :host([variant=subtle]) .button:hover:not(:disabled) { background: var(--op-line); filter: none; }
        :host([variant=brand]) .button { background: var(--op-green); border-color: var(--op-green); color: var(--op-navy); }
        :host([variant=danger]) .button { background: transparent; border-color: transparent; color: var(--op-red); }
        :host([variant=danger]) .button:hover:not(:disabled) { border-color: var(--op-red); filter: none; }
        :host([size=small]) .button { font-size: 13px; min-height: 30px; padding: 0 12px; }
        ::slotted([slot=icon]) { flex: none; height: 1.2em; width: 1.2em; }
    `];

    @property({ reflect: true }) variant: 'primary' | 'quiet' | 'subtle' | 'brand' | 'danger' = 'primary';
    @property({ reflect: true }) size: 'normal' | 'small' = 'normal';
    @property({ type: Boolean, reflect: true }) disabled = false;
    @property({ type: Boolean, reflect: true }) block = false;
    /** `submit` and `reset` act on the surrounding form. */
    @property() type: 'button' | 'submit' | 'reset' = 'button';
    /** Makes it a link. */
    @property() href?: string;
    @property() target?: string;
    /** The form value, as a native submit button has. */
    @property() name = '';
    @property() value = '';

    protected internals = this.attachInternals();

    formDisabledCallback(disabled: boolean): void { this.disabled = disabled; }

    render() {
        if (this.href !== undefined) {
            return html`<a class="button" part="button" href=${this.href} target=${ifDefined(this.target)} rel=${ifDefined(this.target === '_blank' ? 'noopener' : undefined)}
                aria-disabled=${this.disabled ? 'true' : 'false'}><slot name="icon"></slot><slot></slot></a>`;
        }

        return html`<button class="button" part="button" type="button" ?disabled=${this.disabled} @click=${this.#click}><slot name="icon"></slot><slot></slot></button>`;
    }

    #click() {
        const form = this.internals.form;
        if (!form) return;
        if (this.type === 'submit') form.requestSubmit();
        else if (this.type === 'reset') form.reset();
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-button': OpButton }
}
