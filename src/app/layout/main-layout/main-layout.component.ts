import { Component, inject } from "@angular/core";
import { SidebarService } from "../../core/services/sidebar.service";

@Component({
  standalone: false,
  selector: "app-main-layout",
  templateUrl: "./main-layout.component.html",
  styleUrl: "./main-layout.component.scss",
})
export class MainLayoutComponent {
  private sidebarService = inject(SidebarService)

  get sidebarCollapsedSignal() {
    return this.sidebarService.isCollapsed
  }
}
