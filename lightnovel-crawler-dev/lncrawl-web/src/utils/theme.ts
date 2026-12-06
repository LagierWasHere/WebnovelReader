import type { ThemeConfig } from 'antd';
import { theme } from 'antd';

export const APP_THEME_NAMES = ['dark', 'light', 'midnight', 'forest'] as const;
export type AppThemeName = (typeof APP_THEME_NAMES)[number];

export const APP_THEME_OPTIONS = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'midnight', label: 'Midnight' },
  { value: 'forest', label: 'Forest' },
];

const sharedComponents: ThemeConfig['components'] = {
  Menu: {
    iconSize: 16,
    collapsedIconSize: 14,
    subMenuItemBg: 'transparent',
  },
  Typography: {
    colorLink: '#8dc5f8',
    colorLinkHover: '#cda8f0',
    colorLinkActive: '#7f9ef3',
  },
};

const appThemes: Record<AppThemeName, ThemeConfig> = {
  dark: {
    algorithm: theme.darkAlgorithm,
    token: {
      colorPrimary: '#1d6a3c',
      colorBgBase: '#1c1c1c',
      colorBgLayout: '#1c1c1c',
    },
    components: {
      ...sharedComponents,
      Menu: {
        ...sharedComponents?.Menu,
        itemHoverBg: '#1d1d1d',
        colorPrimary: '#a9d134',
      },
    },
  },
  light: {
    algorithm: theme.defaultAlgorithm,
    token: {
      colorPrimary: '#1d6a3c',
      colorBgLayout: '#f5f7f5',
    },
    components: sharedComponents,
  },
  midnight: {
    algorithm: theme.darkAlgorithm,
    token: {
      colorPrimary: '#8b5cf6',
      colorBgBase: '#000000',
      colorBgLayout: '#000000',
      colorBgContainer: '#09090b',
    },
    components: sharedComponents,
  },
  forest: {
    algorithm: theme.darkAlgorithm,
    token: {
      colorPrimary: '#68c989',
      colorBgBase: '#102019',
      colorBgLayout: '#102019',
      colorBgContainer: '#193126',
    },
    components: sharedComponents,
  },
};

export const isAppThemeName = (value: string): value is AppThemeName =>
  APP_THEME_NAMES.includes(value as AppThemeName);

export const getAppTheme = (name: AppThemeName) => appThemes[name];
