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

export const ListRows: Story = {
    render: () => html`<div role="list" style="max-width: 720px">
        <op-list-row role="listitem" heading="Pixel 9" detail="OwnPass for Android, added 3 Dec 2026, last seen 20 Dec 2026"><op-badge slot="status">Active</op-badge><op-button slot="actions" variant="danger" size="small">Forget</op-button></op-list-row>
        <op-list-row role="listitem" heading="Work laptop" detail="Chrome extension, added 19 Dec 2026" attention><span slot="status">Waiting for code</span>
            <op-button slot="actions" variant="quiet" size="small">Enter code</op-button>
            <op-input label="Activation code from the e-mail" required></op-input></op-list-row>
        <op-list-row role="listitem" heading="Bitwarden import" detail="Reads a .json file"><span slot="icon">B</span><span slot="status">.json</span></op-list-row></div>`,
};

export const Section: Story = {
    render: () => html`<op-section heading="Shared with" description="These people can open this item.">
        <op-button slot="action" variant="quiet" size="small">Add</op-button><p style="margin: 0">Only you can open this item.</p></op-section>`,
};

export const Password: Story = {
    render: () => html`<p><op-password value="kT9#mQ2vL!x7Rw4$"></op-password></p><p><op-password large value="correct horse 7 battery staple"></op-password></p>
        <p><op-password value="secret" .shown=${false}></op-password></p>`,
};

export const Outcome: Story = {
    render: () => html`<op-outcome heading="42 items imported">Everything is encrypted and in your vault.<op-button slot="action">Show items</op-button><op-button slot="action" variant="quiet">Import another file</op-button></op-outcome>
        <op-outcome status="partial" heading="40 items imported">Choose the same file again to add what is missing.</op-outcome>`,
};

export const Stat: Story = {
    render: () => html`<op-stat look="plate" value="42">items ready to import<br>export.json</op-stat>
        <div style="display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); margin-top: 14px">
        <op-stat value="30">Logins<op-icon slot="icon" name="login"></op-icon></op-stat><op-stat value="12">Secure notes<op-icon slot="icon" name="note"></op-icon></op-stat></div>`,
};
