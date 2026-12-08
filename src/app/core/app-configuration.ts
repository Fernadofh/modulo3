import { InjectionToken } from '@angular/core';

export interface AppConfiguration {
  apiBaseUrl: string;
}

export const APP_CONFIGURATION = new InjectionToken<AppConfiguration>(
  'APP_CONFIGURATION'
);
