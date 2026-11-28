import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostsDashboardComponent } from './component/posts-dashboard/posts-dashboard.component';

const routes: Routes = [

  {
    path:"posts",
    component:PostsDashboardComponent

  },
  {
    path:"",
    redirectTo:"posts",
    pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
