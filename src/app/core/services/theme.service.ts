
import {
    Injectable,
    signal,
    effect,
    inject,
    PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

export type Theme = 'dark' | 'light';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {

    // Detect whether the application is running in browser
    // or on the server.
    private readonly platformId = inject(PLATFORM_ID);

    private readonly isBrowser = isPlatformBrowser(
        this.platformId
    );

    // Initialize theme safely.
    private readonly themeState = signal<Theme>(
        this.getSavedTheme()
    );

    readonly theme = this.themeState.asReadonly();

    constructor() {

        // Effects run only in the browser.
        effect(() => {

            if (!this.isBrowser) {
                return;
            }

            const currentTheme = this.theme();

            // Apply theme to the HTML document.
            document.documentElement.setAttribute(
                'data-theme',
                currentTheme
            );

            // Save selected theme.
            localStorage.setItem(
                'portfolio-theme',
                currentTheme
            );

        });

    }

    // Get previously saved theme safely.
    private getSavedTheme(): Theme {

        if (!this.isBrowser) {
            return 'dark';
        }

        try {

            const savedTheme = localStorage.getItem(
                'portfolio-theme'
            );

            return savedTheme === 'light' ? 'light' : 'dark';

        } catch (error) {

            console.warn(
                'Unable to access saved theme:',
                error
            );

            return 'dark';

        }

    }

    // Toggle between dark and light themes.
    toggleTheme(): void {

        this.themeState.update(current =>
            current === 'dark' ? 'light' : 'dark'
        );

    }

    // Set a specific theme.
    setTheme(theme: Theme): void {

        this.themeState.set(theme);

    }

}
