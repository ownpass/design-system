import { LitElement, css, svg } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { ICONS } from '../icons.js';

/** A line icon. It takes the text colour and scales with the font size unless `size` is set. */
@customElement('op-icon')
export class OpIcon extends LitElement {
    static styles = css`:host { display: inline-flex; flex: none; height: 1.25em; width: 1.25em; } svg { height: 100%; width: 100%; }`;

    /** A name from the icon set: the item types (login, mfa, note, card, ...) and the interface icons (plus, search, copy, ...). */
    @property() name = 'generic';
    /** Pixels, when the icon should not follow the font size. */
    @property({ type: Number }) size?: number;
    /** A text alternative. Without it the icon is hidden from screen readers. */
    @property() label = '';

    protected willUpdate(): void {
        if (this.size) this.style.cssText = `height:${this.size}px;width:${this.size}px`;
        else this.style.cssText = '';
    }

    render() {
        return svg`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
            role=${this.label ? 'img' : 'presentation'} aria-label=${this.label || (undefined as unknown as string)} aria-hidden=${this.label ? 'false' : 'true'}>${unsafeSVG(ICONS[this.name] ?? ICONS['generic'] ?? '')}</svg>`;
    }
}

declare global {
    interface HTMLElementTagNameMap { 'op-icon': OpIcon }
}
