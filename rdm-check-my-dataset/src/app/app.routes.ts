import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { Checks} from './components/checks/checks';

export const routes: Routes = [
    { path: "checks", component: Checks},
    { path: "**", redirectTo: "checks"},
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled', useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
