import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';

import { inject } from '@angular/core'; // add to your existing @angular/core import
import { UserService } from '../../user.service';

import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowRight,
  lucideBuilding2,
  lucideDownload,
  lucideGlobe,
  lucidePlus,
  lucideSearch,
  lucideUserMinus,
  lucideUserPlus,
  lucideUsers,
} from '@ng-icons/lucide';

export interface KpiCard {
  label: string;
  value: number;
  chip: string;
  chipClass: string;
  caption: string;
  icon: string;
  iconWrapClass: string;
}

export interface CompanyInfo {
  initials: string;
  name: string;
  subtitle: string;
  cin: string;
  registration: string;
  incorporation: string;
  headquarters: string;
  relationship: string;
  affiliation: string;
  spoc: string;
}

export interface BoardMovement {
  initials: string;
  name: string;
  date: string;
  detail: string;
}

export interface SubmissionUpdate {
  name: string;
  email: string;
  confirmedOn: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIcon],
  providers: [
    provideIcons({
      lucideArrowRight,
      lucideBuilding2,
      lucideDownload,
      lucideGlobe,
      lucidePlus,
      lucideSearch,
      lucideUserMinus,
      lucideUserPlus,
      lucideUsers,
    }),
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // Header
  protected readonly user = inject(UserService).user;

  readonly searchTerm = signal('');

  // KPI cards (blue / green / orange shades with dark-mode variants)
  readonly kpis = signal<KpiCard[]>([ 
    {
      label: 'Total Directors',
      value: 22,
      chip: 'All Verified',
      chipClass:
        'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
      caption: '100% active DIN verification',
      icon: 'lucideUsers',
      iconWrapClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    {
      label: 'Total Companies',
      value: 25,
      chip: 'Active Entities',
      chipClass:
        'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300',
      caption: '496 Total Associated Group',
      icon: 'lucideBuilding2',
      iconWrapClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    {
      label: 'Board Additions',
      value: 0,
      chip: 'Pending',
      chipClass: 'border-border bg-muted text-muted-foreground',
      caption: 'All appointments filed',
      icon: 'lucideUserPlus',
      iconWrapClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Board Cessations',
      value: 2,
      chip: '',
      chipClass: '',
      caption: 'Ceased in current cycle',
      icon: 'lucideUserMinus',
      iconWrapClass: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    },
  ]);

  // Company dossier
  readonly company = signal<CompanyInfo>({
    initials: 'TP',
    name: 'THE TATA POWER COMPANY LIMITED',
    subtitle: 'Statutory Secretarial & Corporate Governance Dossier',
    cin: 'L28920MH1919PLC0...',
    registration: 'Indian Public Ltd',
    incorporation: '18-Sep-1919',
    headquarters: 'Mumbai, MH',
    relationship: 'Associate Company',
    affiliation: 'Tata Sons Pvt Ltd',
    spoc: 'Vispi S Patel (CS & Compliance Officer)',
  });

  // Mandatory confirmation
  readonly cycle = 'September-2026';
  readonly dataCertified = signal(true);
  readonly profileCertified = signal(true);

  readonly canConfirm = computed(
    () => this.dataCertified() && this.profileCertified()
  );

  // Board additions
  readonly additions = signal<BoardMovement[]>([
    {
      initials: 'AV',
      name: 'Mr. Ankur Verma',
      date: '26-Sep-2025',
      detail: 'Non Executive Director - Tata Capital Limited',
    },
    {
      initials: 'RK',
      name: 'Rajesh Kumar',
      date: '26-Sep-2025',
      detail: 'Non Executive Chairman - MahaOnline Limited',
    },
  ]);

  // Board cessations
  readonly cessations = signal<BoardMovement[]>([
    {
      initials: 'SD',
      name: 'Mr. Sanjay V. Dutt',
      date: '15-Aug-2025',
      detail: 'Tenure Completed (Sec 149(11) Term 2)',
    },
    {
      initials: 'RN',
      name: 'R. N. Mukhija',
      date: '30-Jun-2025',
      detail: 'Resignation filed (Form DIR-11 & DIR-12)',
    },
  ]);

  // Submission updates
  readonly submissions = signal<SubmissionUpdate[]>([
    {
      name: 'Lodha Kamakshi',
      email: 'kamakshi.lodha@tatapower.com',
      confirmedOn: '06-Oct-2025 10:43 AM',
    },
    {
      name: 'Singh Preeti',
      email: 'preetisingh@tatapower.com',
      confirmedOn: '08-Oct-2025 12:47 PM',
    },
  ]);

  // Search
  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
  }

  // Actions
  addCompany(): void {
    // TODO: Navigate to the add-company form / open dialog.
  }

  exportData(): void {
    // TODO: Connect the export service.
  }

  openDossier(): void {
    // TODO: Navigate to the company dossier.
  }

  confirmAndSeal(): void {
    if (!this.canConfirm()) return;

    // TODO: Call API to confirm and seal the audit log.
  }
}