import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';

import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowRight,
  lucideDownload,
  lucidePlus,
  lucideSearch,
} from '@ng-icons/lucide';

export type CompanyStatus = 'Active' | 'Inactive';

export interface CompanyRow {
  name: string;
  cin: string;
  type: string;
  affiliatedCompany: string;
  vertical: string;
  registration: string;
  status: CompanyStatus;
}

@Component({
  selector: 'app-companies-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIcon],
  providers: [
    provideIcons({
      lucideArrowRight,
      lucideDownload,
      lucidePlus,
      lucideSearch,
    }),
  ],
  templateUrl: './companies.html',
  styleUrl: './companies.css',
})
export class CompaniesList {
  readonly searchTerm = signal('');

  // Status badge colours (light + dark compatible)
  readonly statusClass: Record<CompanyStatus, string> = {
    Active:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    Inactive: 'border-border bg-muted text-muted-foreground',
  };

  // Replace with data from your API / service
  readonly companies = signal<CompanyRow[]>([
    {
      name: 'The Tata Power Company Limited',
      cin: 'L28920MH1919PLC000567',
      type: 'Equity Listed',
      affiliatedCompany: 'Tata Sons Private Limited',
      vertical: 'Energy & Power Utilities',
      registration: 'Indian',
      status: 'Active',
    },
    {
      name: 'Tata Power Solar Systems Limited',
      cin: 'U40106MH1989PLC054360',
      type: 'Unlisted Public',
      affiliatedCompany: 'The Tata Power Company Limited',
      vertical: 'Renewable Energy Solutions',
      registration: 'Indian',
      status: 'Active',
    },
    {
      name: 'Tata Power Renewable Energy Limited',
      cin: 'U40108MH2007PLC168314',
      type: 'Unlisted Public',
      affiliatedCompany: 'The Tata Power Company Limited',
      vertical: 'Clean Energy & Wind',
      registration: 'Indian',
      status: 'Active',
    },
  ]);

  /** Companies matching the search text (name, CIN, type, affiliate, vertical) */
  readonly filteredCompanies = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return this.companies();

    return this.companies().filter((c) =>
      [c.name, c.cin, c.type, c.affiliatedCompany, c.vertical, c.registration, c.status]
        .join(' ')
        .toLowerCase()
        .includes(term)
    );
  });

  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  addCompany(): void {
    // TODO: Navigate to the add-company form / open dialog.
  }

  exportList(): void {
    // TODO: Connect the export service (export filteredCompanies()).
  }

  viewDossier(company: CompanyRow): void {
    // TODO: Navigate to the company dossier, e.g. router.navigate(['/companies', company.cin]).
  }
}