import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { PrimeNG } from "primeng/config";
import { HttpClientModule } from '@angular/common/http';


import { LayoutModule } from "./layout/layout.module";
import { SharedModule } from "./shared/shared.module";

@Component({
  standalone: true,
  imports: [RouterOutlet, LayoutModule, HttpClientModule, SharedModule],
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(private primeng: PrimeNG) {
    this.primeng.ripple.set(true)
  }
}
