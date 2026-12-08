import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'votaciones', pathMatch: 'full' },
  {
    path: 'votaciones',
    loadChildren: () =>
      import('./components/votes-page/votes.module').then((module) => module.VotesModule)
  },
  {
    path: 'ingresar',
    loadChildren: () =>
      import('./auth/auth.module').then((module) => module.AuthModule)
  },
  {
    path: 'mi-espacio',
    loadChildren: () =>
      import('./account/account.module').then((module) => module.AccountModule)
  },
  { path: '**', redirectTo: 'votaciones' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
