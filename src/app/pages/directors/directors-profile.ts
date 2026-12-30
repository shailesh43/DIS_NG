import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowLeft,
  lucideBadgeCheck,
  lucideImage,
  lucideUserX,
} from '@ng-icons/lucide';

export type ProfileTab = 'information' | 'directorship' | 'changes';
export type DirectorshipStatus = 'Active' | 'Inactive';

export interface Directorship {
  company: string;
  cin: string;
  boardRole: string;
  appointmentDate: string; // ISO date
  status: DirectorshipStatus;
}

export interface DirectorProfileData {
  din: string;
  name: string;
  designation: string;
  company: string;
  gender: string;
  dob: string; // ISO date (yyyy-mm-dd)
  address: string;
  compliant: boolean;
  mcaVerified: boolean;
  isTataBoardMember: string;
  employmentAssociation: string;
  functionBackground: string;
  industryBackground: string;
  summary: string;
  directorships: Directorship[];
}

// Sample data keyed by DIN. Replace with an API / service call.
const DIRECTORS: Record<string, DirectorProfileData> = {
  '00162957': {
    din: '00162957',
    name: 'Mr. Deepak Kapoor',
    designation: 'Independent Director',
    company: 'The Tata Power Company Limited',
    gender: 'Male',
    dob: '1959-01-07',
    address: 'Flat no. 3803, Jacob Circle, Mumbai - 400 011',
    compliant: true,
    mcaVerified: true,
    isTataBoardMember: 'Yes',
    employmentAssociation: 'No Employment Association',
    functionBackground: 'Accounting, Finance',
    industryBackground: 'Accounting, Financial Services',
    summary:
      'Mr. Deepak Kapoor was the Chairman and CEO of PwC India until 2017. He is a fellow member of ICAI and ICSI. He brings over 35 years of distinguished experience in auditing, forensic investigations, and corporate governance across multiple sectors.',
    directorships: [
      {
        company: 'The Tata Power Company Limited',
        cin: 'L28920MH1919PLC000567',
        boardRole: 'Independent Director (Audit Chair)',
        appointmentDate: '2019-04-01',
        status: 'Active',
      },
      {
        company: 'Tata Realty & Infrastructure Limited',
        cin: 'U70102MH2007PLC168307',
        boardRole: 'Independent Director',
        appointmentDate: '2020-06-12',
        status: 'Active',
      },
    ],
  },
  '01785164': {
    din: '01785164',
    name: 'Dr. Praveer Sinha',
    designation: 'Managing Director & CEO',
    company: 'The Tata Power Company Limited',
    gender: 'Male',
    dob: '1962-01-01',
    address: 'Sample address - to be replaced',
    compliant: true,
    mcaVerified: true,
    isTataBoardMember: 'Yes',
    employmentAssociation: 'Employed by Tata Power',
    functionBackground: 'Operations & Leadership',
    industryBackground: 'Energy & Power Utilities',
    summary: 'Sample summary - to be replaced with data from the API.',
    directorships: [
      {
        company: 'The Tata Power Company Limited',
        cin: 'L28920MH1919PLC000567',
        boardRole: 'Managing Director & CEO',
        appointmentDate: '2018-01-01',
        status: 'Active',
      },
    ],
  },
  '00207720': {
    din: '00207720',
    name: 'Ms. Anjali Bansal',
    designation: 'Independent Woman Director',
    company: 'The Tata Power Company Limited',
    gender: 'Female',
    dob: '1970-01-01',
    address: 'Sample address - to be replaced',
    compliant: true,
    mcaVerified: true,
    isTataBoardMember: 'Yes',
    employmentAssociation: 'No Employment Association',
    functionBackground: 'ESG & Strategy',
    industryBackground: 'Venture Capital & Consulting',
    summary: 'Sample summary - to be replaced with data from the API.',
    directorships: [
      {
        company: 'The Tata Power Company Limited',
        cin: 'L28920MH1919PLC000567',
        boardRole: 'Independent Woman Director',
        appointmentDate: '2020-01-01',
        status: 'Active',
      },
    ],
  },
};

@Component({
  selector: 'app-director-profile',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIcon, RouterLink, DatePipe],
  providers: [
    provideIcons({
      lucideArrowLeft,
      lucideBadgeCheck,
      lucideImage,
      lucideUserX,
    }),
  ],
  templateUrl: './directors-profile.html',
  styleUrl: './directors.css',
})
export class DirectorProfile {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly tabs: { id: ProfileTab; label: string }[] = [
    { id: 'information', label: 'Director Information' },
    { id: 'directorship', label: 'Directorship' },
    { id: 'changes', label: 'Track Changes' },
  ];

  readonly activeTab = signal<ProfileTab>('information');

  // Status badge colours (light + dark compatible)
  readonly statusClass: Record<DirectorshipStatus, string> = {
    Active:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    Inactive: 'border-border bg-muted text-muted-foreground',
  };

  /** DIN from the /directors/:din route */
  private readonly din = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('din'))),
    { initialValue: this.route.snapshot.paramMap.get('din') }
  );

  /** Director for the current DIN (null if not found) */
  readonly director = computed<DirectorProfileData | null>(() => {
    const din = this.din();
    return din ? (DIRECTORS[din] ?? null) : null;
  });

  /** Age calculated from date of birth */
  readonly age = computed(() => {
    const d = this.director();
    if (!d) return null;

    const dob = new Date(d.dob);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const hadBirthday =
      today.getMonth() > dob.getMonth() ||
      (today.getMonth() === dob.getMonth() && today.getDate() >= dob.getDate());
    if (!hadBirthday) age--;
    return age;
  });

  selectTab(tab: ProfileTab): void {
    this.activeTab.set(tab);
  }

  openCompany(cin: string): void {
    this.router.navigate(['/companies', cin]);
  }
}