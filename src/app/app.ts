import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AppSidebar } from './app-sidebar';
import { HlmSidebarImports } from '@spartan-ng/helm/sidebar';

@Component({
  selector: 'app-root',
  imports: [
    AppSidebar,
    HlmSidebarImports,
    RouterOutlet,
  ],
  template: `
    <app-sidebar>

      <main hlmSidebarInset>

        <!-- Top Navigation Header -->
        <header class="flex h-14 items-center border-b px-4">
          <button hlmSidebarTrigger></button>
        </header>

        <!-- Routed Page Content -->
        <div class="flex-1 p-4">
          <router-outlet />
        </div>

      </main>

    </app-sidebar>
  `,
})
export class App {}
