import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideDownload, lucidePlus, lucideSearch } from '@ng-icons/lucide';

export type DirectorStatus = 'Active' | 'Inactive';
export type DirectorTone = 'blue' | 'neutral' | 'purple';

export interface DirectorRow {
  name: string;
  initials: string;
  designation: string;
  tone: DirectorTone;
  din: string;
  gender: string;
  industryBackground: string;
  functionalBackground: string;
  status: DirectorStatus;
}

@Component({
  selector: 'app-directors-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIcon],
  providers: [
    provideIcons({
      lucideDownload,
      lucidePlus,
      lucideSearch,
    }),
  ],
  templateUrl: './directors.html',
  styleUrl: './directors.css',
})
export class DirectorsList {
  private readonly router = inject(Router);

  readonly searchTerm = signal('');

  // Status badge colours (light + dark compatible)
  readonly statusClass: Record<DirectorStatus, string> = {
    Active:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    Inactive: 'border-border bg-muted text-muted-foreground',
  };

  // Avatar circle colours per designation tone
  readonly avatarClass: Record<DirectorTone, string> = {
    blue: 'bg-blue-500/15 text-blue-700 dark:text-blue-300',
    neutral: 'bg-muted text-muted-foreground',
    purple: 'bg-purple-500/15 text-purple-700 dark:text-purple-300',
  };

  // Designation text colours per tone
  readonly designationClass: Record<DirectorTone, string> = {
    blue: 'text-blue-600 dark:text-blue-400',
    neutral: 'text-muted-foreground',
    purple: 'text-purple-600 dark:text-purple-400',
  };

  // Replace with data from your API / service
  readonly directors = signal<DirectorRow[]>([
    {
      name: 'Mr. Deepak Kapoor',
      initials: 'DK',
      designation: 'Independent Director',
      tone: 'blue',
      din: '00162957',
      gender: 'Male',
      industryBackground: 'Accounting, Financial Services',
      functionalBackground: 'Audit, Governance & Finance',
      status: 'Active',
    },
    {
      name: 'Dr. Praveer Sinha',
      initials: 'PS',
      designation: 'Managing Director & CEO',
      tone: 'neutral',
      din: '01785164',
      gender: 'Male',
      industryBackground: 'Energy & Power Utilities',
      functionalBackground: 'Operations & Leadership',
      status: 'Active',
    },
    {
      name: 'Ms. Anjali Bansal',
      initials: 'AB',
      designation: 'Independent Woman Director',
      tone: 'purple',
      din: '00207720',
      gender: 'Female',
      industryBackground: 'Venture Capital & Consulting',
      functionalBackground: 'ESG & Strategy',
      status: 'Active',
    },
  ]);

  /** Directors matching the search text (name, DIN, designation, backgrounds) */
  readonly filteredDirectors = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return this.directors();

    return this.directors().filter((d) =>
      [
        d.name,
        d.din,
        d.designation,
        d.gender,
        d.industryBackground,
        d.functionalBackground,
        d.status,
      ]
        .join(' ')
        .toLowerCase()
        .includes(term)
    );
  });

  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  addDirector(): void {
    // TODO: Navigate to the add-director form / open dialog.
  }

  exportRegister(): void {
    // TODO: Connect the export service (export filteredDirectors()).
  }

  viewProfile(director: DirectorRow): void {
    this.router.navigate(['/directors', director.din]);
  }
}
