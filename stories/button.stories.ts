import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
    title: 'Actions/Button',
    component: 'op-button',
    argTypes: {
        variant: { control: 'select', options: ['primary', 'quiet', 'subtle', 'brand', 'danger'] },
        size: { control: 'select', options: ['normal', 'small'] },
    },
    args: { variant: 'primary', size: 'normal', disabled: false, block: false, label: 'Save entry' },
    render: ({ variant, size, disabled, block, label }) => html`<op-button variant=${variant} size=${size} ?disabled=${disabled} ?block=${block}>${label}</op-button>`,
};
export default meta;
type Story = StoryObj;

export const Primary: Story = {};
export const Quiet: Story = { args: { variant: 'quiet', label: 'Cancel' } };
export const Danger: Story = { args: { variant: 'danger', label: 'Delete entry' } };
export const Disabled: Story = { args: { disabled: true } };
export const Small: Story = { args: { size: 'small', variant: 'quiet', label: 'Copy' } };

export const AllVariants: Story = {
    render: () => html`<div style="display: flex; gap: 8px; flex-wrap: wrap">
        <op-button>Primary</op-button><op-button variant="quiet">Quiet</op-button><op-button variant="subtle">Subtle</op-button>
        <op-button variant="brand">Brand</op-button><op-button variant="danger">Danger</op-button>
        <op-button><op-icon slot="icon" name="plus"></op-icon>With icon</op-button>
        <op-button href="https://ownpass.org" target="_blank" variant="quiet">As a link</op-button></div>`,
};

export const IconButtons: Story = {
    render: () => html`<div style="display: flex; gap: 8px; align-items: center">
        <op-icon-button icon="copy" label="Copy password"></op-icon-button>
        <op-icon-button icon="eye" label="Show password"></op-icon-button>
        <op-icon-button icon="back" label="Back" outlined></op-icon-button>
        <op-icon-button icon="close" label="Remove" danger></op-icon-button></div>`,
};

export const Icons: Story = {
    render: () => html`<div style="display: grid; grid-template-columns: repeat(6, 90px); gap: 12px; text-align: center; font: 12px sans-serif">
        ${['login', 'mfa', 'note', 'card', 'loyalty', 'licence', 'wifi', 'identity', 'bank', 'contact', 'recovery', 'ssh', 'api', 'database', 'email', 'subscription', 'crypto', 'generic', 'plus', 'search', 'copy', 'dots', 'back', 'close', 'check', 'upload', 'lock', 'eye', 'refresh']
            .map((n) => html`<div><op-icon name=${n} size="28"></op-icon><br>${n}</div>`)}</div>`,
};
