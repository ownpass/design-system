import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { tokens } from '../tokens.js';

/**
 * One row of a list that people manage, such as devices, groups or accounts: a title with a detail line,
 * a status, and the actions for this row. Rows stack with a rule between them. Put rows in a plain
 * container, for example a `<div role="list">` with `role="listitem"` on each row.
 *
 * @slot icon - A tile before the title, such as an icon or a letter.
 * @slot status - A badge or a short word, such as "Active".
 * @slot actions - Buttons for this row.
 * @slot - Extra content under the row, such as a form that opens when an action is chosen.
 */
@customElement('op-list-row')
export class OpListRow extends LitElement {
    static styles = [tokens, css`
        :host { border-top: 1px solid var(--op-line); color: var(--op-navy); container-type: inline-size; display: block; font: 400 15px/1.5 var(--op-font-text); }
        :host(:last-child) { border-bottom: 1px solid var(--op-line); }
        .row { align-items: center; display: flex; flex-wrap: wrap; gap: 8px 20px; padding: 16px 0; }
        .icon { align-items: center; background: var(--op-green-tint); border-radius: 10px; color: var(--op-green-dark); display: none; flex: none; font-size: 24px; height: 44px; justify-content: center; width: 44px; }
        :host([has-icon]) .icon { display: flex; }
        .what { flex: 1; min-width: 200px; overflow-wrap: anywhere; }
        strong { display: block; font-weight: 700; }
        .detail { color: var(--op-muted); display: block; }
        .status { color: var(--op-muted); }
        :host([attention]) .status { color: var(--op-amber); font-weight: 700; }
        .actions { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
        .more { padding-bottom: 16px; }
        .more[hidden] { display: none; }
        @container (max-width: 280px) {
            .what { flex-basis: 100%; }
            .actions { justify-content: flex-start; }
        }
    `];

    @property() heading = '';
    @property() detail = '';
    /** Colours the status as needing attention, such as "Waiting for code". */
    @property({ type: Boolean, reflect: true }) attention = false;
    @property({ type: Boolean, reflect: true, attribute: 'has-icon' }) hasIcon = false;

    render() {
        return html`<div class="row"><span class="icon"><slot name="icon" @slotchange=${this.#icon}></slot></span>
            <div class="what"><strong>${this.heading}</strong>${this.detail ? html`<span class="detail">${this.detail}</span>` : ''}</div>
            <span class="status"><slot name="status"></slot></span><div class="actions"><slot name="actions"></slot></div></div>
            <div class="more" ?hidden=${!this.hasMore}><slot @slotchange=${this.#more}></slot></div>`;
    }

    @state() private hasMore = false;

    #icon(e: Event) {
        this.hasIcon = (e.target as HTMLSlotElement).assignedNodes().length > 0;
    }

    #more(e: Event) {
        this.hasMore = (e.target as HTMLSlotElement).assignedNodes().some((n) => n.nodeType === 1 || (n.textContent ?? '').trim() !== '');
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-list-row': OpListRow }
}
