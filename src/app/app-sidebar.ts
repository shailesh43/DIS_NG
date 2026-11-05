import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { HlmSidebarImports } from '@spartan-ng/helm/sidebar';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';

import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideHouse,
  lucideBuilding,
  lucideBuilding2,
  lucideUser,
  lucideUsers,
  lucideSettings,
  lucideBell,
  lucideBadgeCheck,
  lucideLogOut,
  lucideChevronsUpDown,
} from '@ng-icons/lucide';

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
                    <button hlmDropdownMenuItem routerLink="/settings">
                      <ng-icon name="lucideBadgeCheck" />
                      Account
                    </button>
                    <button hlmDropdownMenuItem routerLink="/settings">
                      <ng-icon name="lucideSettings" />
                      Settings
                    </button>
                    <button hlmDropdownMenuItem>
                      <ng-icon name="lucideBell" />
                      Notifications
                    </button>
                  </div>

                  <div hlmDropdownMenuSeparator></div>

                  <button hlmDropdownMenuItem (click)="logout()">
                    <ng-icon name="lucideLogOut" />
                    Log out
                  </button>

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
      lucideSettings,
      lucideBell,
      lucideBadgeCheck,
      lucideLogOut,
      lucideChevronsUpDown,
    }),
  ],
})
export class AppSidebar {

  // Replace with your real auth service / user state
  protected readonly user = signal({
    name: 'Shailesh Sathe',
    email: 'shailesh.sathe@tatapower.com',
    role: 'Admin',
  });

  protected initials() {
    return this.user()
      .name.split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  protected logout() {
    // TODO: call your auth service, then navigate to /login
    console.log('Logging out');
  }

  protected readonly NAV_ITEMS = [
    {
      title: 'Home',
      url: '/',
      icon: 'lucideHouse',
    },
    {
      title: 'Companies List',
      url: '/companies',
      icon: 'lucideBuilding',
    },
    {
      title: 'Directors List',
      url: '/directors',
      icon: 'lucideUser',
    },
    {
      title: 'My Directors',
      url: '/my-directors',
      icon: 'lucideUsers',
    },
    {
      title: 'My Companies',
      url: '/my-companies',
      icon: 'lucideBuilding2',
    },
  ];

}