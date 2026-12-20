import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = { title: 'Layout/Components', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const types = [['login', 'Logins', 12], ['wifi', 'Wi-Fi', 2], ['note', 'Notes', 5]] as const;

export const AppShell: Story = {
    render: () => html`<op-app-shell>
        <strong slot="top" style="font: 700 21px var(--op-font-display); width: 172px">OwnPass</strong>
        <op-button slot="top" variant="brand">Add item</op-button>
        <op-nav-heading slot="nav">Types</op-nav-heading>
        <op-nav-link slot="nav" href="#all" current>All items<span slot="end">19</span></op-nav-link>
        ${types.map(([, name, n]) => html`<op-nav-link slot="nav" href="#${name}">${name}<span slot="end">${n}</span></op-nav-link>`)}
        <op-nav-link slot="nav" style="margin-top: auto">Walter</op-nav-link>
        <div style="padding: 0 40px 32px"><op-page-head heading="Generator" sticky><op-button slot="action" variant="quiet">Copy</op-button></op-page-head><p>The page goes here.</p></div>
    </op-app-shell>`,
};

export const SplitView: Story = {
    render: () => html`<op-app-shell>
        <strong slot="top">OwnPass</strong>
        <op-nav-link slot="nav" current href="#">All items</op-nav-link>
        <op-split-view>
            <div slot="list" style="padding: 8px; overflow: auto; display: grid; gap: 8px; align-content: start">
                <op-entry-card heading="GitHub" detail="walter@example.com" icon="login" selected></op-entry-card>
                <op-entry-card heading="Home wifi" detail="Fritzbox 7590" icon="wifi"></op-entry-card></div>
            <div slot="detail"><op-page-head heading="GitHub" flush><op-badge slot="action">Login</op-badge></op-page-head>
                <op-data-row label="Username">walter</op-data-row><op-data-row label="Password"><op-copyable value="x" mono>••••••••</op-copyable></op-data-row></div>
        </op-split-view></op-app-shell>`,
};

export const AuthLayout: Story = {
    render: () => html`<op-auth-layout>
        <h2 slot="aside" style="font: 700 40px/1.2 var(--op-font-display); margin: 0; max-width: 11em">Your passwords, only yours.</h2>
        <p slot="aside" style="margin: 0; max-width: 34em">OwnPass encrypts everything on your device before it is sent anywhere.</p>
        <op-steps .steps=${['Account', 'Password']} current="0"></op-steps>
        <h1 style="font: 700 30px var(--op-font-display); margin: 0 0 12px">Sign in</h1>
        <op-input label="Email" type="email" required></op-input><op-input label="Master password" type="password" required></op-input>
        <op-button block>Sign in</op-button><op-button block variant="subtle" style="margin-top: 8px">Create an account</op-button>
    </op-auth-layout>`,
};
