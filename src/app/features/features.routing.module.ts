import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { routes } from './features.routes';

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FeaturesRoutingModule {}
