import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
    title: 'Components/Input',
    component: 'op-input',
    argTypes: { type: { control: 'select', options: ['text', 'password', 'email', 'url', 'search'] } },
    args: { label: 'Username', value: '', type: 'text', placeholder: '', hint: '', error: '', disabled: false, secret: false },
    render: (a) => html`<div style="width: 320px"><op-input label=${a.label} .value=${a.value} type=${a.type}
        placeholder=${a.placeholder} hint=${a.hint} error=${a.error} ?disabled=${a.disabled} ?secret=${a.secret}></op-input></div>`,
};
export default meta;

type Story = StoryObj;

export const Default: Story = { args: { placeholder: 'name@example.com' } };
export const WithHint: Story = { args: { hint: 'The name you sign in with.' } };
export const WithError: Story = { args: { value: 'nobody', error: 'This username is already taken.' } };
export const Secret: Story = { args: { label: 'Password', type: 'password', value: 'correct horse battery', secret: true } };
export const Disabled: Story = { args: { value: 'read only', disabled: true } };
