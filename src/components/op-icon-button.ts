import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';
import './op-icon.js';

/** A square button with rounded corners and only an icon, for toolbars and rows. `label` is required: it is the accessible name. */
@customElement('op-icon-button')
export class OpIconButton extends LitElement {
    static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
    static styles = [tokens, css`
        :host { display: inline-block; }
        button {
            align-items: center; background: none; border: 1px solid transparent; border-radius: var(--op-radius-control); color: var(--op-muted); cursor: pointer;
            display: flex; font-size: 19px; height: 36px; justify-content: center; padding: 0; width: 36px;
        }
        button:hover:not(:disabled) { background: var(--op-green-tint); color: var(--op-green-dark); }
        button:focus-visible { outline: var(--op-focus-ring); outline-offset: 1px; }
        button:disabled { cursor: default; opacity: 0.4; }
        :host([outlined]) button { border-color: var(--op-border-control); color: var(--op-navy); height: 40px; width: 40px; }
        :host([small]) button { font-size: 16px; height: 32px; width: 32px; }
        :host([danger]) button { color: var(--op-red); }
    `];

    @property() icon = 'dots';
    @property() label = '';
    @property({ type: Boolean, reflect: true }) disabled = false;
    @property({ type: Boolean, reflect: true }) outlined = false;
    @property({ type: Boolean, reflect: true }) danger = false;
    @property({ type: Boolean, reflect: true }) small = false;
    @property({ type: Boolean }) pressed?: boolean;

    render() {
        return html`<button type="button" aria-label=${this.label} aria-pressed=${this.pressed === undefined ? (undefined as unknown as string) : String(this.pressed)} ?disabled=${this.disabled}>
            <op-icon name=${this.icon}></op-icon></button>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-icon-button': OpIconButton }
}
