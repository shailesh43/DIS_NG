
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';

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
  readonly user = {
    initials: 'SD',
    name: 'Shivshankar Dube',
    company: 'The Tata Power Company Ltd.',
  };

  readonly searchTerm = signal('');

  // KPI cards
  readonly kpis = signal<KpiCard[]>([
    {
      label: 'Total Directors',
      value: 22,
      chip: 'All Verified',
      chipClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      caption: '100% active DIN verification',
      icon: 'lucideUsers',
      iconWrapClass: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Total Companies',
      value: 25,
      chip: 'Active Entities',
      chipClass: 'bg-blue-50 text-blue-700 border-blue-200',
      caption: '496 Total Associated Group',
      icon: 'lucideBuilding2',
      iconWrapClass: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Board Additions',
      value: 0,
      chip: 'Pending',
      chipClass: 'bg-slate-100 text-slate-600 border-slate-200',
      caption: 'All appointments filed',
      icon: 'lucideUserPlus',
      iconWrapClass: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Board Cessations',
      value: 2,
      chip: '',
      chipClass: '',
      caption: 'Ceased in current cycle',
      icon: 'lucideUserMinus',
      iconWrapClass: 'bg-orange-50 text-orange-600',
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
