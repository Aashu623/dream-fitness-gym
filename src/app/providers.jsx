'use client';
import { Provider } from 'react-redux';
import store from '../redux/store';
import { Theme } from '@radix-ui/themes';
import '@radix-ui/themes/styles.css';

export default function Providers({ children }) {
    return (
        <Provider store={store}>
            <Theme>{children}</Theme>
        </Provider>
    );
}
