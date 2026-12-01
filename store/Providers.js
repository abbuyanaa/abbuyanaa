'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import createStore from './configureStore';

export default function Providers({ children, preloadedState }) {
  const store = useRef();

  if (!store.current) {
    store.current = createStore(preloadedState);
  }

  return (
    <Provider store={store.current}>
      {children}
    </Provider>
  );
}
