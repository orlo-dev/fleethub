import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export type FrameKind = 'page' | 'phone' | 'tv';

export interface ScreenEntry {
  path: string;
  title: string;
  frame: FrameKind;
  Component: LazyExoticComponent<ComponentType>;
}

export interface ScreenGroup {
  heading: string;
  note: string;
  screens: ScreenEntry[];
}

/** Every screen of the Fleet Hub design, grouped as on the design canvas. */
export const SCREEN_GROUPS: ScreenGroup[] = [
  {
    heading: 'Version 1',
    note: 'The V1 build: two trucks, four users, two of each kit. Start here.',
    screens: [
      {
        path: '/v1/operations',
        title: 'Operations Center: status, swap, daily assignments',
        frame: 'page',
        Component: lazy(() => import('../screens/V1Ops')),
      },
      {
        path: '/v1/field',
        title: 'Field: pre-trip with photos (phone, offline)',
        frame: 'phone',
        Component: lazy(() => import('../screens/V1Field')),
      },
      {
        path: '/v1/field-kit',
        title: 'Field: load out, specialty checkout, strip-down (phone)',
        frame: 'phone',
        Component: lazy(() => import('../screens/V1FieldKit')),
      },
      {
        path: '/v1/wallboard',
        title: 'Wallboard: Ready board and Morning launch (TV)',
        frame: 'tv',
        Component: lazy(() => import('../screens/V1Wall')),
      },
      {
        path: '/v1/service',
        title: 'Technical Service Center: issues and clearing holds',
        frame: 'page',
        Component: lazy(() => import('../screens/V1Shop')),
      },
      {
        path: '/v1/equipment',
        title: 'Equipment and kits: kits, templates, gear, specialty, consumables',
        frame: 'page',
        Component: lazy(() => import('../screens/V1Equip')),
      },
      {
        path: '/v1/admin',
        title: 'Administration: users and stacked roles',
        frame: 'page',
        Component: lazy(() => import('../screens/V1Admin')),
      },
    ],
  },
  {
    heading: 'v0.4 exploration',
    note: 'Earlier exploration, kept for reference.',
    screens: [
      {
        path: '/explore/sign-in',
        title: 'Sign in and sample accounts',
        frame: 'page',
        Component: lazy(() => import('../screens/SignIn')),
      },
      {
        path: '/explore/operations',
        title: 'Operations Center (desktop)',
        frame: 'page',
        Component: lazy(() => import('../screens/Main')),
      },
      {
        path: '/explore/field',
        title: 'Field Operations (crew phone)',
        frame: 'phone',
        Component: lazy(() => import('../screens/Field')),
      },
      {
        path: '/explore/admin',
        title: 'Administration (desktop)',
        frame: 'page',
        Component: lazy(() => import('../screens/Admin')),
      },
      {
        path: '/explore/people',
        title: 'People and access (desktop)',
        frame: 'page',
        Component: lazy(() => import('../screens/People')),
      },
      {
        path: '/explore/schedule',
        title: 'Schedule (desktop)',
        frame: 'page',
        Component: lazy(() => import('../screens/Schedule')),
      },
      {
        path: '/explore/assets',
        title: 'Fleet and equipment management (desktop)',
        frame: 'page',
        Component: lazy(() => import('../screens/Assets')),
      },
    ],
  },
  {
    heading: 'Later versions (V2 and V3)',
    note: 'Planned for later versions, kept for reference.',
    screens: [
      {
        path: '/later/service',
        title: 'V2 · Technical Service Center',
        frame: 'page',
        Component: lazy(() => import('../screens/Service')),
      },
      {
        path: '/later/work-order',
        title: 'V2 · Work order with QA',
        frame: 'page',
        Component: lazy(() => import('../screens/WorkOrder')),
      },
      {
        path: '/later/checks',
        title: 'V2 · Check builder',
        frame: 'page',
        Component: lazy(() => import('../screens/Checks')),
      },
      {
        path: '/later/dashboard',
        title: 'V3 · Dashboard: operations home',
        frame: 'page',
        Component: lazy(() => import('../screens/Dashboard')),
      },
      {
        path: '/later/reports',
        title: 'V3 · Reports',
        frame: 'page',
        Component: lazy(() => import('../screens/Reports')),
      },
      {
        path: '/later/finance',
        title: 'V3 · Finance and replace vs repair',
        frame: 'page',
        Component: lazy(() => import('../screens/Finance')),
      },
      {
        path: '/later/jobs',
        title: 'V3 · Jobs and calculators',
        frame: 'page',
        Component: lazy(() => import('../screens/Jobs')),
      },
    ],
  },
];

export const ALL_SCREENS = SCREEN_GROUPS.flatMap((g) => g.screens);
