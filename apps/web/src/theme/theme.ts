import { type ConvertCSSVariablesInput, createTheme, type CSSVariablesResolver } from '@mantine/core';

import { breakpoints } from './breakpoints';
import { colors } from './colors';

export const theme = createTheme({
  breakpoints: breakpoints,
  primaryColor: 'atrament',
  primaryShade: { light: 7, dark: 4 },
  colors: colors,
  white: '#ffffff',
  black: '#1f1d1a',
  fontFamily: '"IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  fontFamilyMonospace: '"IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace',
  headings: {
    fontFamily: 'Fraunces, Georgia, "Times New Roman", serif',
    fontWeight: '600',
    sizes: {
      h1: { fontSize: '2.25rem', lineHeight: '1.15' },
      h2: { fontSize: '1.75rem', lineHeight: '1.2' },
      h3: { fontSize: '1.375rem', lineHeight: '1.3' },
      h4: { fontSize: '1.125rem', lineHeight: '1.35' },
      h5: { fontSize: '1rem', lineHeight: '1.4' },
      h6: { fontSize: '0.875rem', lineHeight: '1.4' },
    },
  },
  defaultRadius: 'md',
  radius: { xs: '4px', sm: '6px', md: '10px', lg: '14px', xl: '20px' },
  cursorType: 'pointer',
  focusRing: 'auto',
  components: {
    Button: { defaultProps: { fw: 500 } },
    Code: { styles: { root: { fontSize: '0.86em' } } },
    Drawer: { defaultProps: { overlayProps: { backgroundOpacity: 0.35, blur: 2 } } },
    Tooltip: { defaultProps: { openDelay: 300, withArrow: true } },
  },
});

export const cssVariablesResolver: CSSVariablesResolver = (): ConvertCSSVariablesInput => ({
  variables: {},
  light: { '--mantine-color-body': '#faf8f4' },
  dark: { '--mantine-color-body': '#1b1917' },
});
