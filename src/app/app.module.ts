import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import{HttpClientModule}from '@angular/common/http'

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material/material.module';
import { PostsDashboardComponent } from './component/posts-dashboard/posts-dashboard.component';
import { PostFormComponent } from './component/post-form/post-form.component';
import { PostCardComponent } from './component/post-card/post-card.component';
import { GetConfirmationComponent } from './component/get-confirmation/get-confirmation.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    PostsDashboardComponent,
    PostFormComponent,
    PostCardComponent,
    GetConfirmationComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MaterialModule,
    ReactiveFormsModule,
    HttpClientModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
