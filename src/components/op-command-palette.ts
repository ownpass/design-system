import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { emit } from '../events.js';
import { tokens } from '../tokens.js';

export interface OpCommand {
    label: string;
    /** A short word on the right, such as the kind of command. */
    hint?: string;
}

/**
 * A search box with a list of commands, in a modal dialog. It only shows what it is given: the app
 * filters, so it decides what matches, and runs the chosen command.
 *
 * Call `toggle()`, `show()` or `hide()` to open and close it.
 *
 * @fires op-query - On every keystroke. `detail.value` holds the text. Set `commands` in response.
 * @fires op-run - When a command is chosen with Enter or a click. `detail.index` is its place in `commands` and `detail.alt` is true with Ctrl or Cmd held.
 * @fires op-close - After the palette closed.
 */
@customElement('op-command-palette')
export class OpCommandPalette extends LitElement {
    static styles = [tokens, css`
        dialog {
            background: var(--op-white); border: 0; border-radius: var(--op-radius-panel); box-shadow: 0 24px 60px rgba(0, 38, 62, 0.35); box-sizing: border-box; color: var(--op-navy);
            font: 400 15px/1.5 var(--op-font-text); margin: 12vh auto auto; padding: 0; width: min(580px, calc(100vw - 24px));
        }
        dialog::backdrop { background: rgba(0, 38, 62, 0.55); }
        input {
            background: none; border: 0; border-bottom: 1px solid var(--op-line); border-radius: 0; box-sizing: border-box; color: inherit; font: inherit; font-size: 18px;
            min-height: 58px; outline: 0; padding: 0 20px; width: 100%;
        }
        input::placeholder { color: var(--op-muted); }
        ul { list-style: none; margin: 0; max-height: min(360px, 50vh); overflow: auto; padding: 8px; }
        li { align-items: center; border-radius: 8px; cursor: pointer; display: flex; gap: 12px; justify-content: space-between; padding: 9px 12px; }
        li span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        li small { color: var(--op-muted); font-size: 13px; white-space: nowrap; }
        li:hover { background: var(--op-porcelain); }
        li[aria-selected=true] { background: var(--op-green-tint); }
        p { margin: 0; padding: 12px 20px; }
        .keys { border-top: 1px solid var(--op-line); color: var(--op-muted); font-size: 13px; }
        @media (max-width: 860px) { .keys { display: none; } }
    `];

    @property({ attribute: false }) commands: OpCommand[] = [];
    @property() placeholder = 'Search or run a command';
    @property() empty = 'Nothing matches.';
    /** The line at the bottom, which explains the keys. Leave it empty to hide it. */
    @property() keys = 'Enter runs the command. Escape closes.';
    @state() private active = 0;
    @state() private text = '';
    @query('dialog') private dialog!: HTMLDialogElement;
    @query('input') private input!: HTMLInputElement;

    get isOpen(): boolean { return this.dialog?.open === true; }

    show(): void {
        if (this.isOpen) return;
        this.text = '';
        this.active = 0;
        emit(this, 'op-query', { value: '' });
        this.dialog.showModal();
        this.input.focus();
    }

    hide(): void {
        if (this.isOpen) this.dialog.close();
    }

    toggle(): void {
        if (this.isOpen) this.hide();
        else this.show();
    }

    protected willUpdate(changed: Map<string, unknown>): void {
        if (changed.has('commands')) this.active = 0;
    }

    render() {
        return html`<dialog aria-label="Command palette" @close=${() => emit(this, 'op-close')} @click=${(e: MouseEvent) => { if (e.target === this.dialog) this.hide(); }}>
            <input type="text" role="combobox" aria-expanded="true" aria-controls="commands" aria-autocomplete="list" aria-label=${this.placeholder} placeholder=${this.placeholder}
                aria-activedescendant=${this.commands.length ? `command-${this.active}` : (undefined as unknown as string)}
                autocomplete="off" spellcheck="false" .value=${this.text} @input=${this.#input} @keydown=${this.#key}>
            <ul id="commands" role="listbox" aria-label="Results">${this.commands.map((c, i) => html`<li role="option" id=${`command-${i}`} aria-selected=${i === this.active ? 'true' : 'false'}
                @click=${() => this.#run(i, false)}><span>${c.label}</span>${c.hint ? html`<small>${c.hint}</small>` : nothing}</li>`)}</ul>
            ${this.commands.length ? nothing : html`<p>${this.empty}</p>`}
            ${this.keys ? html`<p class="keys">${this.keys}</p>` : nothing}</dialog>`;
    }

    #input(e: Event) {
        this.text = (e.target as HTMLInputElement).value;
        this.active = 0;
        emit(this, 'op-query', { value: this.text });
    }

    #key(e: KeyboardEvent) {
        const count = this.commands.length;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            this.active = count ? (this.active + (e.key === 'ArrowDown' ? 1 : -1) + count) % count : 0;
            void this.updateComplete.then(() => this.renderRoot.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }));
        } else if (e.key === 'Enter' && !e.isComposing) {
            e.preventDefault();
            e.stopPropagation();
            this.#run(this.active, e.ctrlKey || e.metaKey);
        }
    }

    #run(index: number, alt: boolean) {
        if (!this.commands[index]) return;
        this.hide();
        emit(this, 'op-run', { index, alt });
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-command-palette': OpCommandPalette }
}
