// src/app/auth/auth.config.ts
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { inject, Provider } from '@angular/core';
import {
  MSAL_INSTANCE, MSAL_INTERCEPTOR_CONFIG, MsalBroadcastService,
  MsalInterceptor, MsalInterceptorConfiguration, MsalService,
} from '@azure/msal-angular';
import {
  BrowserCacheLocation, InteractionType, PublicClientApplication,
} from '@azure/msal-browser';

import { environment } from '../environments/environment';

const CLIENT_ID = environment.clientId;
const TENANT_ID = environment.tenantId; // confirm for this app
const SCOPES = ['user.read'];

function msalInstanceFactory() {
  return new PublicClientApplication({
    auth: {
      clientId: CLIENT_ID,
      authority: `https://login.microsoftonline.com/${TENANT_ID}`,
      // Must be registered in Entra ID under the "Single-page application" platform
      redirectUri: window.location.origin + '/',
    },
    cache: { cacheLocation: BrowserCacheLocation.SessionStorage },
  });
}

function msalInterceptorConfigFactory(): MsalInterceptorConfiguration {
  return {
    interactionType: InteractionType.Redirect,
    // Add your backend API URL and its scope here
    protectedResourceMap: new Map([
      ['https://graph.microsoft.com/v1.0/me', SCOPES],
    ]),
  };  
}

/** Runs before the app renders: finishes a redirect, or sends the user to sign in. */
export async function initAuth(): Promise<void> {
  const msal = inject(MsalService).instance; // inject() must come before any await

  await msal.initialize();
  const result = await msal.handleRedirectPromise({ navigateToLoginRequestUrl: false });
  const account = result?.account ?? msal.getActiveAccount() ?? msal.getAllAccounts()[0];

  if (!account) {
    await msal.loginRedirect({ scopes: SCOPES });
    return new Promise<void>(() => {}); // hold startup while the browser leaves the page
  }

  msal.setActiveAccount(account);
}

export const authProviders: Provider[] = [
  { provide: MSAL_INSTANCE, useFactory: msalInstanceFactory },
  { provide: MSAL_INTERCEPTOR_CONFIG, useFactory: msalInterceptorConfigFactory },
  { provide: HTTP_INTERCEPTORS, useClass: MsalInterceptor, multi: true },
  MsalService,
  MsalBroadcastService,
];