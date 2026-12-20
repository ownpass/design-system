import { LitElement, css, html } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emit } from '../events.js';
import { tokens } from '../tokens.js';

/**
 * A modal dialog on the native `<dialog>`: focus is trapped, Escape closes it, the page behind is inert.
 * It does not close itself: it fires `op-close` and the app sets `open` to false.
 *
 * @slot - The content.
 * @slot actions - The buttons, aligned to the end.
 * @fires op-close - On Escape or a click on the backdrop.
 */
@customElement('op-dialog')
export class OpDialog extends LitElement {
    static styles = [tokens, css`
        dialog {
            background: var(--op-white); border: 0; border-radius: var(--op-radius-panel); box-shadow: 0 24px 60px rgba(0, 38, 62, 0.35); box-sizing: border-box;
            color: var(--op-navy); font: 400 15px/1.5 var(--op-font-text); margin: auto; max-height: calc(100vh - 32px); overflow: auto; padding: 28px; width: min(440px, calc(100vw - 24px));
        }
        :host([wide]) dialog { width: min(580px, calc(100vw - 24px)); }
        :host([flush]) dialog { padding: 0; }
        dialog::backdrop { background: rgba(0, 38, 62, 0.55); }
        h2 { font: 700 22px/1.2 var(--op-font-display); letter-spacing: -0.01em; margin: 0 0 20px; overflow-wrap: anywhere; }
        .body { margin-bottom: 20px; }
        .actions { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
        .body:last-child, .actions:empty + .body { margin-bottom: 0; }
    `];

    @property({ type: Boolean, reflect: true }) open = false;
    @property() heading = '';
    @query('dialog') private dialog!: HTMLDialogElement;

    protected updated(): void {
        if (this.open && !this.dialog.open) this.dialog.showModal();
        else if (!this.open && this.dialog.open) this.dialog.close();
    }

    render() {
        return html`<dialog aria-labelledby=${this.heading ? 'title' : (undefined as unknown as string)} @cancel=${this.#cancel} @click=${this.#click}>
            ${this.heading ? html`<h2 id="title">${this.heading}</h2>` : ''}
            <div class="body"><slot></slot></div>
            <div class="actions"><slot name="actions"></slot></div>
        </dialog>`;
    }

    #cancel(e: Event) {
        e.preventDefault();
        emit(this, 'op-close');
    }

    #click(e: MouseEvent) {
        if (e.target === this.dialog) emit(this, 'op-close');
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-dialog': OpDialog }
}
