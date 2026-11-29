import type { AcceptedPlugin } from 'postcss';
import postcssPresetMantine from 'postcss-preset-mantine';
import postcssSimpleVarsUntyped from 'postcss-simple-vars';

import { breakpoints } from './breakpoints';

const postcssSimpleVars = postcssSimpleVarsUntyped as (options: {
  variables: Record<string, string>;
}) => AcceptedPlugin;

const breakpointVariables = Object.fromEntries(
  Object.entries(breakpoints).map(([key, value]) => [`mantine-breakpoint-${key}`, value]),
);

/* eslint-disable @typescript-eslint/no-unsafe-call -- both plugins ship types that return `any` */
export const postcssPlugins = [
  postcssPresetMantine(),
  postcssSimpleVars({ variables: breakpointVariables }),
];
