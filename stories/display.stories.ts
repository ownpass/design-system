import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = { title: 'Display/Components', parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj;

export const EntryCards: Story = {
    render: () => html`<div style="display: grid; gap: 8px; width: 380px">
        <op-entry-card heading="GitHub" detail="walter@example.com" type="Login" icon="login"></op-entry-card>
        <op-entry-card heading="Home wifi" detail="Fritzbox 7590" type="Wi-Fi" icon="wifi" selected></op-entry-card>
        <op-entry-card heading="A very long entry title that does not fit on one line of the card" detail="a-long-address@some-long-domain.example.com" icon="bank"></op-entry-card></div>`,
};

export const TypePicker: Story = {
    render: () => html`<div style="display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); max-width: 720px">
        <op-type-card heading="Login" icon="login" first>A website or app with a username and password.</op-type-card>
        <op-type-card heading="Wi-Fi" icon="wifi">A network name and its password.</op-type-card>
        <op-type-card heading="Bank card" icon="card" via="Needs the Android app">Card number, expiry and code.</op-type-card></div>`,
};

export const Badges: Story = {
    render: () => html`<div style="display: flex; gap: 8px; align-items: center"><op-badge>Login</op-badge><op-badge href="#">As a link</op-badge>
        <op-badge variant="weak">Weak</op-badge><op-badge variant="fair">Fair</op-badge><op-badge variant="pending">Pending</op-badge><op-badge variant="neutral">Neutral</op-badge></div>`,
};

export const StrengthMeter: Story = {
    render: () => html`<div style="display: grid; gap: 12px"><op-strength-meter level="weak">Weak</op-strength-meter>
        <op-strength-meter level="fair">Fair</op-strength-meter><op-strength-meter level="strong">Strong</op-strength-meter></div>`,
};

export const DetailRows: Story = {
    render: () => html`<div style="width: 560px">
        <op-data-row label="Username"><op-copyable value="walter" label="Copy username">walter</op-copyable></op-data-row>
        <op-data-row label="Password"><op-copyable value="x" mono large label="Copy password">••••••••••••</op-copyable>
            <op-icon-button slot="tools" icon="eye" label="Show"></op-icon-button></op-data-row>
        <op-data-row label="One-time code"><op-otp-code code="123456" left="21"></op-otp-code></op-data-row>
        <op-data-row label="One-time code"><op-otp-code code="654321" left="3"></op-otp-code></op-data-row>
        <op-data-row label="Notes" long>Two lines
of notes</op-data-row></div>`,
};

export const Notices: Story = {
    render: () => html`<div style="display: grid; gap: 12px; width: 560px">
        <op-notice>This server uses an old version of the protocol.<op-button slot="action" size="small" variant="quiet">Details</op-button></op-notice>
        <op-notice variant="error">That password or code is not right.</op-notice>
        <op-notice variant="info">Your vault is up to date.</op-notice></div>`,
};

export const EmptyAndProgress: Story = {
    render: () => html`<div style="width: 440px"><op-empty heading="No entries yet">Add your first login to get started.<op-button slot="action">Add entry</op-button></op-empty>
        <op-progress value="40" max="100">Encrypting 32 of 80</op-progress>
        <p><op-steps .steps=${['Account', 'Master password', 'Recovery key']} current="1"></op-steps></p>
        <p><op-avatar name="Walter"></op-avatar></p></div>`,
};
