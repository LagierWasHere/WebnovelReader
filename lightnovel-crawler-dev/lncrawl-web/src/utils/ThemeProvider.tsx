import { ConfigProvider } from 'antd';
import { createContext, useContext, useEffect, useState } from 'react';
import type { AppThemeName } from './theme';
import { getAppTheme, isAppThemeName } from './theme';

interface AppThemeContextValue {
  themeName: AppThemeName;
  setThemeName: (themeName: AppThemeName) => void;
}

const AppThemeContext = createContext<AppThemeContextValue | undefined>(
  undefined
);
const STORAGE_KEY = 'lncrawl.appTheme';

export const AppThemeProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [themeName, setThemeName] = useState<AppThemeName>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && isAppThemeName(saved) ? saved : 'dark';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, themeName);
    document.documentElement.dataset.appTheme = themeName;
  }, [themeName]);

  return (
    <AppThemeContext.Provider value={{ themeName, setThemeName }}>
      <ConfigProvider theme={getAppTheme(themeName)}>{children}</ConfigProvider>
    </AppThemeContext.Provider>
  );
};

export const useAppTheme = () => {
  const context = useContext(AppThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within AppThemeProvider');
  }
  return context;
};
