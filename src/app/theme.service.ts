import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'dis-portal-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');

  /** User's selection: light, dark or system */
  readonly mode = signal<ThemeMode>(this.getSavedMode());

  private readonly systemDark = signal<boolean>(this.mediaQuery?.matches ?? false);

  /** Effective theme after resolving "system" */
  readonly isDark = computed(() =>
    this.mode() === 'system' ? this.systemDark() : this.mode() === 'dark',
  );

  constructor() {
    // Follow OS theme changes while in "system" mode
    this.mediaQuery?.addEventListener('change', (e) => this.systemDark.set(e.matches));

    effect(() => {
      this.document.documentElement.classList.toggle('dark', this.isDark());
    });

    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, this.mode());
      } catch {
        // storage unavailable, ignore
      }
    });
  }

  setMode(mode: ThemeMode) {
    this.mode.set(mode);
  }

  private getSavedMode(): ThemeMode {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    } catch {
      // ignore
    }
    return 'system';
  }
}