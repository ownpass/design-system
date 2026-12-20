import { LitElement, css, html } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { emit } from '../events.js';
import { tokens } from '../tokens.js';
import './op-icon.js';

/**
 * Where a file is dropped or chosen. It reads nothing: it hands the files to the app.
 *
 * @slot - The heading line.
 * @slot hint - The second line, for example the accepted formats.
 * @fires op-files - When files arrive. `detail.files` holds an array of File.
 */
@customElement('op-drop-zone')
export class OpDropZone extends LitElement {
    static styles = [tokens, css`
        :host { display: block; }
        label {
            align-items: center; background: var(--op-porcelain); border: 2px dashed var(--op-border-control); border-radius: var(--op-radius-panel); box-sizing: border-box; color: var(--op-navy);
            cursor: pointer; display: flex; flex-direction: column; font: 400 15px/1.5 var(--op-font-text); gap: 4px; padding: 36px 20px; text-align: center;
        }
        label:hover, label.over, label:focus-within { background: var(--op-green-tint); border-color: var(--op-green-dark); }
        label:focus-within { outline: var(--op-focus-ring); outline-offset: 2px; }
        /* The children do not take the drag events, or the zone flickers while a file moves over them. */
        label > * { pointer-events: none; }
        input { clip-path: inset(50%); height: 1px; overflow: hidden; position: absolute; width: 1px; }
        .disc { align-items: center; background: var(--op-green); border-radius: 50%; color: var(--op-navy); display: flex; font-size: 28px; height: 64px; justify-content: center; margin-bottom: 10px; width: 64px; }
        .main { font-size: 18px; font-weight: 700; }
        .hint { color: var(--op-muted); }
    `];

    @property() accept = '';
    @property({ type: Boolean }) multiple = false;
    @state() private over = false;
    @query('input') private input!: HTMLInputElement;

    render() {
        return html`<label class=${this.over ? 'over' : ''} @dragover=${this.#over} @dragleave=${() => { this.over = false; }} @drop=${this.#drop}>
            <span class="disc"><op-icon name="upload"></op-icon></span>
            <span class="main"><slot></slot></span><span class="hint"><slot name="hint"></slot></span>
            <input type="file" accept=${this.accept || (undefined as unknown as string)} ?multiple=${this.multiple} @change=${this.#pick}>
        </label>`;
    }

    #over(e: DragEvent) {
        e.preventDefault();
        this.over = true;
    }

    #drop(e: DragEvent) {
        e.preventDefault();
        this.over = false;
        const files = [...(e.dataTransfer?.files ?? [])];
        if (files.length) emit(this, 'op-files', { files: this.multiple ? files : files.slice(0, 1) });
    }

    #pick() {
        const files = [...(this.input.files ?? [])];
        this.input.value = '';
        if (files.length) emit(this, 'op-files', { files });
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-drop-zone': OpDropZone }
}
