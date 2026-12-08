import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VotesPageComponent } from './votes-page.component';

const routes: Routes = [{ path: '', component: VotesPageComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VotesRoutingModule {}
