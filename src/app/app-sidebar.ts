import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MsalService } from '@azure/msal-angular';

import { HlmSidebarImports } from '@spartan-ng/helm/sidebar';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { UserService } from './user.service';

import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideHouse,
  lucideBuilding,
  lucideBuilding2,
  lucideUser,
  lucideUsers,
  lucideBell,
  lucideBadgeCheck,
  lucideLogOut,
  lucideChevronsUpDown,
  lucideChevronRight,
  lucideSun,
  lucideMoon,
  lucideMonitor,
  lucideCheck,
} from '@ng-icons/lucide';

import { ThemeService, ThemeMode } from './theme.service';

@Component({
  selector: 'app-sidebar',
  imports: [
    HlmSidebarImports,
    HlmDropdownMenuImports,
    NgIcon,
    RouterLink,
    RouterLinkActive,
  ],
  template: `
    <div hlmSidebarWrapper>
      <hlm-sidebar>

        <!-- Sidebar Header -->
        <div hlmSidebarHeader>
          <div class="px-2 py-2 text-base font-semibold">
            DIS Portal
          </div>
        </div>

        <!-- Sidebar Navigation -->
        <div hlmSidebarContent>
          <div hlmSidebarGroup>

            <div hlmSidebarGroupLabel>
              Quick Links
            </div>

            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>
                @for (item of NAV_ITEMS; track item.title) {
                  <li hlmSidebarMenuItem>
                    <a
                      hlmSidebarMenuButton
                      [routerLink]="item.url"
                      routerLinkActive
                      [routerLinkActiveOptions]="{
                        exact: item.url === '/'
                      }"
                      #rla="routerLinkActive"
                      [isActive]="rla.isActive"
                      ariaCurrentWhenActive="page"
                    >
                      <ng-icon [name]="item.icon" />
                      <span>{{ item.title }}</span>
                    </a>
                  </li>
                }
              </ul>
            </div>

          </div>
        </div>

        <!-- Sidebar Footer: User -->
        <div hlmSidebarFooter>
          <ul hlmSidebarMenu>
            <li hlmSidebarMenuItem>

              <button
                hlmSidebarMenuButton
                size="lg"
                [hlmDropdownMenuTrigger]="userMenu"
                side="right"
                align="end"
              >
                <div
                  class="flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold bg-zinc-200 dark:bg-zinc-800"
                >
                  {{ initials() }}
                </div>

                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-medium">{{ user().name }}</span>
                  <span class="truncate text-xs text-muted-foreground">
                    {{ user().role || 'User' }}
                  </span>
                </div>

                <ng-icon name="lucideChevronsUpDown" class="ml-auto" />
              </button>

              <!-- Main user menu -->
              <ng-template #userMenu>
                <div hlmDropdownMenu class="w-60">

                  <div hlmDropdownMenuLabel class="flex flex-col">
                    <span class="font-medium">{{ user().name }}</span>
                    <span class="text-xs text-muted-foreground">
                      {{ user().email || 'abc@example.com' }}
                    </span>
                  </div>

                  <div hlmDropdownMenuSeparator></div>

                  <div hlmDropdownMenuGroup>
                    <!-- Account -->
                    <button hlmDropdownMenuItem routerLink="/settings">
                      <ng-icon name="lucideBadgeCheck" />
                      Account
                    </button>

                    <!-- Theme submenu trigger -->
                    <button
                      hlmDropdownMenuItem
                      type="button"
                      [hlmDropdownMenuTrigger]="themeMenu"
                      side="right"
                      align="start"
                    >
                      <ng-icon [name]="theme.isDark() ? 'lucideMoon' : 'lucideSun'" />
                      Theme
                      <ng-icon name="lucideChevronRight" class="ml-auto" />
                    </button>

                    <!-- Notifications -->
                    <button hlmDropdownMenuItem>
                      <ng-icon name="lucideBell" />
                      Notifications
                    </button>
                  </div>

                  <div hlmDropdownMenuSeparator></div>

                  <!-- Log out -->
                  <button hlmDropdownMenuItem (click)="logout()">
                    <ng-icon name="lucideLogOut" />
                    Log out
                  </button>

                </div>
              </ng-template>

              <!-- Theme submenu: Light / Dark / System -->
              <ng-template #themeMenu>
                <div hlmDropdownMenu class="w-40">
                  @for (option of THEME_OPTIONS; track option.value) {
                    <button
                      hlmDropdownMenuItem
                      type="button"
                      (click)="theme.setMode(option.value)"
                    >
                      <ng-icon [name]="option.icon" />
                      {{ option.label }}
                      @if (theme.mode() === option.value) {
                        <ng-icon name="lucideCheck" class="ml-auto" />
                      }
                    </button>
                  }
                </div>
              </ng-template>

            </li>
          </ul>
        </div>

      </hlm-sidebar>

      <!-- Main Application Content -->
      <ng-content />

    </div>
  `,

  providers: [
    provideIcons({
      lucideHouse,
      lucideBuilding,
      lucideBuilding2,
      lucideUser,
      lucideUsers,
      lucideBell,
      lucideBadgeCheck,
      lucideLogOut,
      lucideChevronsUpDown,
      lucideChevronRight,
      lucideSun,
      lucideMoon,
      lucideMonitor,
      lucideCheck,
    }),
  ],
})
export class AppSidebar {
  protected readonly theme = inject(ThemeService);
  private readonly auth = inject(MsalService);

  // Replace with your real auth service / user state
  protected readonly user = inject(UserService).user;

  protected readonly THEME_OPTIONS: { value: ThemeMode; label: string; icon: string }[] = [
    { value: 'light', label: 'Light', icon: 'lucideSun' },
    { value: 'dark', label: 'Dark', icon: 'lucideMoon' },
    { value: 'system', label: 'System', icon: 'lucideMonitor' },
  ];

  protected initials() {
    return this.user()
      .name.split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  protected logout() {
    this.auth.logoutRedirect({
      account: this.auth.instance.getActiveAccount(),
      postLogoutRedirectUri: window.location.origin + '/',
    });
  }

  protected readonly NAV_ITEMS = [
    { title: 'Home', url: '/', icon: 'lucideHouse' },
    { title: 'Companies List', url: '/companies', icon: 'lucideBuilding' },
    { title: 'Directors List', url: '/directors', icon: 'lucideUser' },
    { title: 'My Directors', url: '/my-directors', icon: 'lucideUsers' },
    { title: 'My Companies', url: '/my-companies', icon: 'lucideBuilding2' },
  ];
}