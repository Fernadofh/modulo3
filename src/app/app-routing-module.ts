import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VotesPageComponent } from './components/votes-page/votes-page.component';

const routes: Routes = [
  { path: '', redirectTo: 'votaciones', pathMatch: 'full' },
  { path: 'votaciones', component: VotesPageComponent },
  { path: '**', redirectTo: 'votaciones' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
