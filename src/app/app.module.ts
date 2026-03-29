import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrownButtonComponent } from './components/brown-button/brown-button.component';

@NgModule({
  declarations: [
    AppComponent,
    BrownButtonComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }