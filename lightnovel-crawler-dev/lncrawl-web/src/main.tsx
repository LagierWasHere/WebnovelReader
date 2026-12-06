import '@fontsource/roboto-slab/800.css';
import './main.scss';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { App } from './pages/index.tsx';
import { persistor, store } from './store/index.ts';
import { setupAxios } from './utils/setupAxios.ts';
import { AppThemeProvider } from './utils/ThemeProvider.tsx';

async function onBeforeLift() {
  try {
    setupAxios();
  } catch (err) {
    console.log(err);
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate
        persistor={persistor}
        onBeforeLift={onBeforeLift}
        loading={<></>}
      >
        <AppThemeProvider>
          <App />
        </AppThemeProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
);
