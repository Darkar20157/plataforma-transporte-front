import { Component, inject, HostListener, type OnInit, type OnDestroy } from "@angular/core";
import { SidebarService, type MenuItem } from "../../core/services/sidebar.service";
import { AuthService } from "../../features/auth/services/auth.service";
import { Role } from "../../features/auth/interfaces/enums/Role";
import { Router } from "@angular/router";

@Component({
  standalone: false,
  selector: "app-sidebar",
  templateUrl: "./sidebar.component.html",
  styleUrl: "./sidebar.component.scss",
})
export class SidebarComponent implements OnInit, OnDestroy {

  role: string | null = null;

  constructor(private authService: AuthService, private router: Router) {
  }

  private sidebarService = inject(SidebarService)

  activeMobileMenu: MenuItem | null = null
  dockVisible = true

  get sidebarCollapsedSignal() {
    return this.sidebarService.isCollapsed
  }

  get menuSidebar() {
    return this.sidebarService.menuSidebar
  }

  get hoveredSection() {
    return this.sidebarService.hoveredSection
  }

  get hasExpandedSections(): boolean {
    return this.menuSidebar.some((section) => section.expanded === true)
  }

  get shouldShowOverlay(): boolean {
    return this.sidebarCollapsedSignal() && this.hasExpandedSections
  }

  ngOnInit() {
    this.role = this.authService.getUserRole();
    if (this.role) {
      this.sidebarService.filterMenuByRole(this.role as Role);
    }
    if (typeof window !== "undefined") {
      window.addEventListener("dockVisibilityChanged", this.onDockVisibilityChanged.bind(this))
    }
  }

  ngOnDestroy() {
    if (typeof window !== "undefined") {
      window.removeEventListener("dockVisibilityChanged", this.onDockVisibilityChanged.bind(this))
    }
  }

  onDockVisibilityChanged(event: any) {
    this.dockVisible = event.detail.visible
  }

  toggleMenuItem(headingIndex: number, menuIndex: number): void {
    this.sidebarService.toggleMenuItem(headingIndex, menuIndex)
  }

  toggleMenuItemCollapsed(headingIndex: number, menuIndex: number): void {
    this.sidebarService.toggleMenuItemCollapsed(headingIndex, menuIndex)
  }

  // Métodos para móvil
  toggleMobileMenuItem(headingIndex: number, menuIndex: number): void {
    const menuItem = this.menuSidebar[headingIndex].menu[menuIndex]

    if (this.activeMobileMenu === menuItem) {
      this.activeMobileMenu = null
    } else {
      this.activeMobileMenu = menuItem
    }
  }

  isMobileMenuExpanded(headingIndex: number, menuIndex: number): boolean {
    const menuItem = this.menuSidebar[headingIndex].menu[menuIndex]
    return this.activeMobileMenu === menuItem
  }

  closeMobileMenu(): void {
    this.activeMobileMenu = null
  }

  toggleSection(headingIndex: number, event?: Event): void {
    if (event) {
      event.stopPropagation()
    }
    this.sidebarService.toggleSection(headingIndex)
  }

  onSectionHover(headingIndex: number): void {
    if (this.sidebarCollapsedSignal()) {
      this.sidebarService.setHoveredSection(headingIndex)
    }
  }

  onSectionLeave(): void {
    if (this.sidebarCollapsedSignal()) {
      this.sidebarService.setHoveredSection(null)
    }
  }

  isSectionExpanded(headingIndex: number): boolean {
    return this.sidebarService.isSectionExpanded(headingIndex)
  }

  closeAllExpandedSections(): void {
    this.menuSidebar.forEach((section) => {
      section.expanded = false
    })
  }

  onOverlayClick(): void {
    this.closeAllExpandedSections()
    this.activeMobileMenu = null
  }

  onSubmenuItemClick(headingIndex: number): void {
    this.toggleSection(headingIndex)
  }

  @HostListener("document:click", ["$event"])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement
    const sidebar = document.querySelector(".sidebar")
    const mobileDock = document.querySelector(".mobile-dock")
    const mobileDropdown = document.querySelector(".mobile-dropdown")

    if (
      sidebar &&
      !sidebar.contains(target) &&
      mobileDock &&
      !mobileDock.contains(target) &&
      mobileDropdown &&
      !mobileDropdown.contains(target)
    ) {
      this.closeAllExpandedSections()
      this.activeMobileMenu = null
    }
  }

  logout(): void {
    console.log("Holap");
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
