import '@mantine/core/styles.css';
import './theme/tokens.css';

import { MantineProvider } from '@mantine/core';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './app'
import { cssVariablesResolver, theme } from './theme';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Brak elementu #root');
}

createRoot(root).render(
  <StrictMode>
    <MantineProvider cssVariablesResolver={cssVariablesResolver} defaultColorScheme='auto' theme={theme}>
      <App />
    </MantineProvider>
  </StrictMode>
);
