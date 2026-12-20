import type { Preview } from '@storybook/web-components-vite';
import '../src/tokens.css';
import '../src/fonts.css';
// Registers every component, the same way an app does with a single import.
import '../src/index.js';

const preview: Preview = {
    parameters: {
        layout: 'centered',
        backgrounds: { options: { porcelain: { name: 'Porcelain', value: '#eef0f3' }, white: { name: 'White', value: '#ffffff' } }, },
    },
    initialGlobals: { backgrounds: { value: 'porcelain' } },
};

export default preview;
