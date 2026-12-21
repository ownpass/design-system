import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = { title: 'Forms/Controls', parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj;

export const Input: Story = {
    render: () => html`<div style="width: 340px">
        <op-input label="Username" placeholder="name@example.com" hint="The name you sign in with."></op-input>
        <op-input label="Address" value="nobody" error="This username is already taken."></op-input>
        <op-input label="Search" search placeholder="Search templates"></op-input>
        <op-input label="Read only" value="disabled" disabled></op-input></div>`,
};

export const Textarea: Story = { render: () => html`<div style="width: 340px"><op-textarea label="Notes" optional></op-textarea></div>` };

export const Select: Story = {
    render: () => html`<div style="width: 340px"><op-select label="Security type" .options=${['WPA3', 'WPA2', 'None']}></op-select>
        <op-select label="Currency (optional)" blank .options=${[{ value: 'eur', label: 'Euro' }, { value: 'usd', label: 'US dollar' }]}></op-select></div>`,
};

export const SecretInput: Story = {
    render: () => html`<div style="width: 340px">
        <op-secret-input label="Password" value="correct horse battery" generate></op-secret-input>
        <op-secret-input label="Recovery notes" multiline value="the private key lives here"></op-secret-input></div>`,
};

export const Choices: Story = {
    render: () => html`<div style="width: 340px">
        <op-checkbox checked>Remember this device<span slot="hint">Skips the code for 30 days.</span></op-checkbox>
        <op-checkbox>Share with the family group</op-checkbox>
        <p><op-segmented label="Kind" value="password" .options=${[{ value: 'password', label: 'Password' }, { value: 'passphrase', label: 'Passphrase' }]}></op-segmented></p>
        <op-range label="Length" unit="characters" min="8" max="64" value="20"></op-range></div>`,
};

/** Every control submits with its form: the output shows what `new FormData(form)` holds. */
export const InAForm: Story = {
    render: () => html`<form style="width: 340px" @submit=${(e: SubmitEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        form.querySelector('pre')!.textContent = JSON.stringify(Object.fromEntries(new FormData(form)), null, 2);
    }}>
        <op-input name="title" label="Title" required></op-input>
        <op-secret-input name="password" label="Password" generate required></op-secret-input>
        <op-select name="kind" label="Type" .options=${['Login', 'Wi-Fi', 'Note']}></op-select>
        <op-checkbox name="share" value="yes">Share</op-checkbox>
        <div style="display: flex; gap: 8px; justify-content: flex-end; margin-top: 16px">
            <op-button type="reset" variant="quiet">Reset</op-button><op-button type="submit">Save</op-button></div>
        <pre style="font: 13px monospace; margin-top: 16px"></pre></form>`,
};

export const DropZone: Story = {
    render: () => html`<div style="width: 440px"><op-drop-zone accept=".csv,.json">Drop a file here<span slot="hint">or <u>choose one</u>. CSV or JSON.</span></op-drop-zone></div>`,
};

export const FieldGroupAndRadios: Story = {
    render: () => html`<form style="max-width: 420px; display: grid; gap: 20px">
        <op-field-group legend="Share with groups" hint="Everyone in a group you choose can open this item.">
            <op-checkbox name="group" value="family">Family<span slot="hint">Anna, Ben</span></op-checkbox><op-checkbox name="group" value="work">Work</op-checkbox></op-field-group>
        <op-field-group legend="Main field"><op-radio name="main" value="user" checked>Username</op-radio><op-radio name="main" value="email">E-mail address</op-radio><op-radio name="main" value="phone">Phone</op-radio></op-field-group></form>`,
};

export const ChoiceTiles: Story = {
    render: () => html`<op-field-group legend="Characters" columns>
        <op-choice-tile checked><span slot="sample">abc</span>Lowercase</op-choice-tile><op-choice-tile checked><span slot="sample">ABC</span>Uppercase</op-choice-tile>
        <op-choice-tile><span slot="sample">123</span>Digits</op-choice-tile><op-choice-tile><span slot="sample">#$&</span>Symbols</op-choice-tile></op-field-group>`,
};
