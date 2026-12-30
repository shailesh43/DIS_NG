import { inject, Injectable, signal } from '@angular/core';
import { MsalService } from '@azure/msal-angular';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly account = inject(MsalService).instance.getActiveAccount();

  readonly user = signal({
    name: this.account?.name ?? '',
    email: this.account?.username ?? '',
    role: (this.account?.idTokenClaims?.['roles'] as string[] | undefined)?.[0] ?? 'User',
  }).asReadonly();
}