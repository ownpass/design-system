import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const keyIcon = html`<svg slot="icon" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/></svg>`;

const meta: Meta = {
    title: 'Components/Entry card',
    component: 'op-entry-card',
    args: { entryId: 'e1', heading: 'GitHub', detail: 'walter@example.com', type: 'Login', selected: false },
    render: (a) => html`<div style="width: 380px"><op-entry-card entryId=${a.entryId} heading=${a.heading} detail=${a.detail}
        type=${a.type} ?selected=${a.selected}>${keyIcon}</op-entry-card></div>`,
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const LongTitle: Story = { args: { heading: 'A very long entry title that does not fit on one line of the card', detail: 'a-long-address@some-long-domain.example.com' } };
export const NoDetail: Story = { args: { detail: '', type: '' } };

export const List: Story = {
    render: () => html`<div style="display: grid; gap: 8px; width: 380px">
        <op-entry-card heading="GitHub" detail="walter@example.com" type="Login">${keyIcon}</op-entry-card>
        <op-entry-card heading="Home wifi" detail="Fritzbox 7590" type="Wi-Fi" selected>${keyIcon}</op-entry-card>
        <op-entry-card heading="Bank" detail="NL00 BANK 0000 0000 00" type="Bank">${keyIcon}</op-entry-card>
    </div>`,
};
