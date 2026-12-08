import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ProposalFormComponent } from '../proposal-form/proposal-form.component';
import { VotesPageComponent } from './votes-page.component';
import { VotesRoutingModule } from './votes-routing.module';

@NgModule({
  declarations: [ProposalFormComponent, VotesPageComponent],
  imports: [CommonModule, ReactiveFormsModule, VotesRoutingModule]
})
export class VotesModule {}
