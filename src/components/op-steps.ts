import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/** A progress strip for a flow with a fixed number of steps, such as sign-up. */
@customElement('op-steps')
export class OpSteps extends LitElement {
    static styles = [tokens, css`
        ol { color: var(--op-muted); display: flex; font: 400 13px var(--op-font-text); gap: 8px; list-style: none; margin: 0 0 28px; padding: 0; }
        li { border-top: 3px solid var(--op-line); flex: 1; padding-top: 6px; }
        li.done, li[aria-current] { border-color: var(--op-green-dark); }
        li[aria-current] { color: var(--op-navy); font-weight: 700; }
    `];

    @property({ attribute: false }) steps: string[] = [];
    /** The index of the current step, counting from 0. */
    @property({ type: Number }) current = 0;

    render() {
        return html`<ol aria-label="Steps">${this.steps.map((s, i) => html`<li class=${i < this.current ? 'done' : ''} aria-current=${i === this.current ? 'step' : (undefined as unknown as string)}>${s}</li>`)}</ol>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-steps': OpSteps }
}
