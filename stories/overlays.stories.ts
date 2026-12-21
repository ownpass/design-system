import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import type { OpDialog } from '../src/components/op-dialog.js';
import type { OpToast } from '../src/components/op-toast.js';
import type { OpCommandPalette } from '../src/components/op-command-palette.js';

const meta: Meta = { title: 'Overlays/Components', parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj;

export const Dialog: Story = {
    render: () => html`<op-button @click=${(e: Event) => { ((e.target as HTMLElement).nextElementSibling as OpDialog).open = true; }}>Delete entry</op-button>
        <op-dialog heading="Delete this entry?" @op-close=${(e: Event) => { (e.target as OpDialog).open = false; }}>
            <p style="margin: 0">GitHub will be removed from this vault and from every device.</p>
            <op-button slot="actions" variant="quiet" @click=${(e: Event) => { ((e.target as HTMLElement).closest('op-dialog') as OpDialog).open = false; }}>Cancel</op-button>
            <op-button slot="actions" variant="danger" @click=${(e: Event) => { ((e.target as HTMLElement).closest('op-dialog') as OpDialog).open = false; }}>Delete</op-button>
        </op-dialog>`,
};

export const Menu: Story = {
    render: () => html`<div style="display: flex; justify-content: flex-end; width: 360px; height: 220px"><op-menu label="Entry actions">
        <button type="button">Edit</button><button type="button">Share</button><button type="button" danger>Delete</button></op-menu></div>`,
};

export const Toast: Story = {
    render: () => html`<op-button @click=${(e: Event) => { ((e.target as HTMLElement).nextElementSibling as OpToast).show('Password copied'); }}>Copy password</op-button><op-toast></op-toast>`,
};

const COMMANDS = [
    { label: 'Add login', hint: 'New' }, { label: 'Add secure note', hint: 'New' }, { label: 'GitHub', hint: 'Login' },
    { label: 'Go to generator', hint: 'Page' }, { label: 'Lock', hint: 'Action' },
];

export const CommandPalette: Story = {
    render: () => html`<op-button @click=${(e: Event) => { ((e.target as HTMLElement).nextElementSibling as OpCommandPalette).show(); }}>Open the palette</op-button>
        <op-command-palette .commands=${COMMANDS} keys="Enter runs the command. Escape closes."
            @op-query=${(e: CustomEvent<{ value: string }>) => { (e.target as OpCommandPalette).commands = COMMANDS.filter((c) => c.label.toLowerCase().includes(e.detail.value.toLowerCase())); }}></op-command-palette>`,
};
