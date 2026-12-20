/** Every event of the design system is a CustomEvent named `op-*` that bubbles and crosses shadow roots. */
export function emit<T>(el: HTMLElement, name: string, detail?: T): boolean {
    return el.dispatchEvent(new CustomEvent<T>(name, { detail, bubbles: true, composed: true }));
}
