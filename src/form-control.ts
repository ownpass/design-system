import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { tokens } from './tokens.js';

type NativeControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

/**
 * Base of every element that takes part in a form. The value is handed to the surrounding form, so
 * `new FormData(form)`, `required`, `form.reset()` and `form.requestSubmit()` work as with native controls.
 */
export abstract class OpFormControl extends LitElement {
    static formAssociated = true;
    static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

    protected internals = this.attachInternals();
    #initial = '';

    @property({ reflect: true }) name = '';
    @property() value = '';
    @property({ type: Boolean, reflect: true }) required = false;
    @property({ type: Boolean, reflect: true }) disabled = false;
    /** A message from the app, such as "That password is not right". It is shown under the field and marks it invalid, but does not block a submit. */
    @property() error = '';

    /** The native control inside the shadow root, which supplies the validity. */
    protected abstract get control(): NativeControl | null;

    get form(): HTMLFormElement | null { return this.internals.form; }
    get validity(): ValidityState { return this.internals.validity; }
    get validationMessage(): string { return this.internals.validationMessage; }
    checkValidity(): boolean { return this.internals.checkValidity(); }
    reportValidity(): boolean { return this.internals.reportValidity(); }

    protected formValue(): string | null { return this.value; }

    protected firstUpdated(): void { this.#initial = this.value; }

    protected updated(): void { this.syncForm(); }

    /** Hands the current value and validity to the form. Also called before a submit, so it never goes out stale. */
    protected syncForm(): void {
        this.internals.setFormValue(this.formValue());
        const control = this.control ?? undefined;
        if (control) this.internals.setValidity(control.validity, control.validationMessage, control);
        else this.internals.setValidity({});
    }

    /**
     * A native input submits its form on Enter, but an input inside a shadow root is not part of the outer form,
     * so the browser does nothing. This does what the browser would have done.
     */
    protected submitOnEnter = (e: KeyboardEvent): void => {
        if (e.key !== 'Enter' || e.isComposing || e.defaultPrevented) return;
        e.preventDefault();
        this.syncForm();
        this.internals.form?.requestSubmit();
    };

    formResetCallback(): void { this.value = this.#initial; }
    formDisabledCallback(disabled: boolean): void { this.disabled = disabled; }
    formStateRestoreCallback(state: string): void { this.value = state; }
}

export const fieldStyles = css`
    /* Spacing sits on an inner element: a page-wide reset that zeroes margins beats anything set on :host. */
    :host { color: var(--op-navy); display: block; font: 400 15px/1.5 var(--op-font-text); }
    .field { margin-bottom: 16px; }
    :host([hidden]) { display: none; }
    :host([hide-label]) .field { margin-bottom: 0; }
    :host([hide-label]) label { clip-path: inset(50%); height: 1px; margin: 0; overflow: hidden; position: absolute; white-space: nowrap; width: 1px; }
    label, .label { display: block; font-weight: 500; margin-bottom: 4px; }
    .optional { color: var(--op-muted); font-weight: 400; }
    .control {
        background: var(--op-white); border: 1px solid var(--op-border-control); border-radius: var(--op-radius-control);
        box-sizing: border-box; color: inherit; font: inherit; margin: 0; min-height: 42px; padding: 8px 12px; width: 100%;
    }
    .control:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
    .control:disabled { background: var(--op-porcelain); color: var(--op-muted); }
    .control[aria-invalid=true] { border-color: var(--op-red); }
    .mono { font-family: var(--op-font-mono); }
    .error, .hint { font-size: 14px; line-height: 1.4; margin-top: 4px; }
    .error { color: var(--op-red); }
    .hint { color: var(--op-muted); }
`;

/** Base of the fields that have a label, a hint and an error line. */
export abstract class OpField extends OpFormControl {
    static styles = [tokens, fieldStyles];

    @property() label = '';
    @property() hint = '';
    /** Keeps the label for screen readers but does not show it, for a field inside a row that already says what it is for. */
    @property({ type: Boolean, reflect: true, attribute: 'hide-label' }) hideLabel = false;
    /** Marks the label as optional instead of marking the required ones. */
    @property({ type: Boolean }) optional = false;

    protected renderLabel(): TemplateResult {
        return html`<label for="control">${this.label}${this.optional ? html` <span class="optional">(optional)</span>` : nothing}</label>`;
    }

    protected renderNote(): TemplateResult | typeof nothing {
        if (this.error) return html`<div id="note" class="error" role="alert">${this.error}</div>`;

        return this.hint ? html`<div id="note" class="hint">${this.hint}</div>` : nothing;
    }

    protected get describedBy(): string | typeof nothing { return this.error || this.hint ? 'note' : nothing; }
}
