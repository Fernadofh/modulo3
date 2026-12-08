import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ProposalFormComponent } from './components/proposal-form/proposal-form.component';
import { VotesPageComponent } from './components/votes-page/votes-page.component';
import { ProposalStore } from './state/proposal-store.service';

@NgModule({
  declarations: [App, ProposalFormComponent, VotesPageComponent],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    ProposalStore
  ],
  bootstrap: [App]
})
export class AppModule { }
