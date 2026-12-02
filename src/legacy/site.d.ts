/** SIB° pages and shell (site.js). */
import type { ComponentType, ReactNode } from 'react';
import type { Route } from '../lib/routes';
export const Shell: ComponentType<{ route: Route; children?: ReactNode }>;
export const PageView: ComponentType<{ route: Route }>;
