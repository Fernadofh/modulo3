import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { APP_CONFIGURATION } from './core/app-configuration';
import { ConsoleProposalAudit, PROPOSAL_AUDIT } from './core/proposal-audit';
import {
  DexieProposalCache,
  ProposalCache,
  ProposalDatabase
} from './state/proposal-database';

@NgModule({
  declarations: [App],
  imports: [BrowserModule, AppRoutingModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    {
      provide: APP_CONFIGURATION,
      useValue: { apiBaseUrl: 'http://127.0.0.1:3000/api' }
    },
    { provide: PROPOSAL_AUDIT, useClass: ConsoleProposalAudit },
    ProposalDatabase,
    DexieProposalCache,
    { provide: ProposalCache, useExisting: DexieProposalCache }
  ],
  bootstrap: [App]
})
export class AppModule {}
