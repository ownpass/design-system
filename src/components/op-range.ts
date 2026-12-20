import { css, html, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emit } from '../events.js';
import { OpFormControl } from '../form-control.js';
import { tokens } from '../tokens.js';

/**
 * A slider with a large readout, like the length in the generator.
 *
 * @fires op-input - While dragging. `detail.value` holds the number.
 * @fires op-change - When released. `detail.value` holds the number.
 */
@customElement('op-range')
export class OpRange extends OpFormControl {
    static styles = [tokens, css`
        :host { color: var(--op-navy); display: block; font: 400 15px/1.5 var(--op-font-text); }
        .field { margin-bottom: 16px; }
        .top { align-items: baseline; display: grid; grid-template-columns: 1fr auto; }
        .top span { color: var(--op-muted); }
        strong { font: 700 30px var(--op-font-display); font-variant-numeric: tabular-nums; margin-right: 4px; }
        input {
            --track: linear-gradient(to right, var(--op-green-dark) var(--fill), var(--op-line) var(--fill));
            appearance: none; background: none; cursor: pointer; height: 32px; margin: 0; width: 100%;
        }
        input:focus-visible { outline: var(--op-focus-ring); outline-offset: 2px; }
        input::-webkit-slider-runnable-track { background: var(--track); border-radius: 4px; height: 8px; }
        input::-moz-range-track { background: var(--track); border-radius: 4px; height: 8px; }
        input::-webkit-slider-thumb { appearance: none; background: var(--op-white); border: 4px solid var(--op-green-dark); border-radius: 50%; height: 24px; margin-top: -8px; width: 24px; }
        input::-moz-range-thumb { background: var(--op-white); border: 4px solid var(--op-green-dark); border-radius: 50%; height: 16px; width: 16px; }
    `];

    @property({ type: Number }) min = 0;
    @property({ type: Number }) max = 100;
    @property({ type: Number }) step = 1;
    @property() label = '';
    /** Text after the number, such as "characters". */
    @property() unit = '';
    @query('input') protected input!: HTMLInputElement;
    protected get control() { return this.input ?? null; }

    render() {
        const value = Number(this.value || this.min);
        const fill = ((value - this.min) / (this.max - this.min || 1)) * 100;

        return html`<div class="field"><div class="top"><span id="l">${this.label}</span><div><strong>${value}</strong>${this.unit ? html`<span>${this.unit}</span>` : nothing}</div></div>
            <input type="range" aria-labelledby="l" min=${this.min} max=${this.max} step=${this.step} .value=${String(value)} ?disabled=${this.disabled}
                style="--fill: ${fill}%" @input=${this.#input} @change=${this.#change}></div>`;
    }

    #input(e: Event) {
        this.value = (e.target as HTMLInputElement).value;
        emit(this, 'op-input', { value: Number(this.value) });
    }

    #change() { emit(this, 'op-change', { value: Number(this.value) }); }
}

declare global {
    interface HTMLElementTagNameMap { 'op-range': OpRange }
}
