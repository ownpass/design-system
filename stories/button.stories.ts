import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
    title: 'Components/Button',
    component: 'op-button',
    argTypes: {
        variant: { control: 'select', options: ['primary', 'quiet', 'danger'] },
        disabled: { control: 'boolean' },
        block: { control: 'boolean' },
        label: { control: 'text' },
    },
    args: { variant: 'primary', disabled: false, block: false, label: 'Save entry' },
    render: ({ variant, disabled, block, label }) => html`<op-button variant=${variant} ?disabled=${disabled} ?block=${block}>${label}</op-button>`,
};
export default meta;

type Story = StoryObj;

export const Primary: Story = {};
export const Quiet: Story = { args: { variant: 'quiet', label: 'Cancel' } };
export const Danger: Story = { args: { variant: 'danger', label: 'Delete entry' } };
export const Disabled: Story = { args: { disabled: true } };
