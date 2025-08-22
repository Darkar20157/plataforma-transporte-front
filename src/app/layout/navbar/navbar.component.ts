import { Component, signal, inject, HostListener, ViewChild, ElementRef } from "@angular/core";
import { Router } from "@angular/router";

import { ThemeService } from "../../core/services/theme.service"
import { SidebarService } from "../../core/services/sidebar.service"

interface ColorOption {
  name: string
  value: string
  color: string
  description: string
}

interface SurfaceOption {
  name: string
  value: string
  lightColor: string
  darkColor: string
  description: string
}

interface SearchSuggestion {
  text: string
  icon: string
  route?: string
  shortcut?: string
}

@Component({
  standalone: false,
  selector: "app-navbar",
  templateUrl: "./navbar.component.html",
  styleUrl: "./navbar.component.scss",
})
export class NavbarComponent {
  private themeService = inject(ThemeService)
  private sidebarService = inject(SidebarService)
  private router = inject(Router)

  @ViewChild("searchInput") searchInput!: ElementRef<HTMLInputElement>

  searchExpanded = signal<boolean>(false)
  themeDrawerVisible = signal<boolean>(false)
  dockVisible = signal<boolean>(true)
  searchQuery = ""

  primaryColors: ColorOption[] = [
    { name: "Esmeralda", value: "emerald", color: "#10b981", description: "Verde vibrante y natural" },
    { name: "Azul", value: "blue", color: "#3b82f6", description: "Azul clásico y confiable" },
    { name: "Púrpura", value: "purple", color: "#a855f7", description: "Púrpura elegante y creativo" },
    { name: "Rosa", value: "rose", color: "#f43f5e", description: "Rosa moderno y cálido" },
    { name: "Naranja", value: "orange", color: "#f97316", description: "Naranja energético y dinámico" },
    { name: "Teal", value: "teal", color: "#14b8a6", description: "Verde azulado sofisticado" },
  ]

  surfaces: SurfaceOption[] = [
    {
      name: "Pizarra",
      value: "slate",
      lightColor: "#f8fafc",
      darkColor: "#0f172a",
      description: "Tonos grises azulados",
    },
    {
      name: "Gris",
      value: "gray",
      lightColor: "#f9fafb",
      darkColor: "#111827",
      description: "Grises neutros clásicos",
    },
    {
      name: "Zinc",
      value: "zinc",
      lightColor: "#fafafa",
      darkColor: "#18181b",
      description: "Grises fríos modernos",
    },
    {
      name: "Neutral",
      value: "neutral",
      lightColor: "#fafafa",
      darkColor: "#171717",
      description: "Tonos completamente neutros",
    },
    {
      name: "Piedra",
      value: "stone",
      lightColor: "#fafaf9",
      darkColor: "#1c1917",
      description: "Grises cálidos naturales",
    },
  ]

  presets = [
    { label: "Aura", value: "aura" },
    { label: "Lara", value: "lara" },
    { label: "Nora", value: "nora" },
    { label: "Material", value: "material" },
  ]

  defaultSuggestions: SearchSuggestion[] = [
    { text: "Gestión de Clientes", icon: "pi pi-users", route: "/client/clients", shortcut: "⌘K" },
    { text: "Conductores", icon: "pi pi-user", route: "/client/drivers" },
    { text: "Vehículos", icon: "pi pi-car", route: "/client/vehicles" },
    { text: "Mantenimiento", icon: "pi pi-cog", route: "/client/maintenance" },
    { text: "Reportes", icon: "pi pi-chart-line", route: "/client/analytics" },
    { text: "Configuraciones", icon: "pi pi-cog", shortcut: "⌘," },
  ]

  searchSuggestions: SearchSuggestion[] = []

  get themeConfigSignal() {
    return this.themeService.themeConfig
  }

  get isDarkModeSignal() {
    return this.themeService.isDarkMode
  }

  get sidebarCollapsedSignal() {
    return this.sidebarService.isCollapsed
  }

  isMobile(): boolean {
    return typeof window !== "undefined" && window.innerWidth <= 768
  }

  toggleSidebar(): void {
    this.sidebarService.toggleSidebar()
  }

  toggleSearch(): void {
    this.searchExpanded.update((expanded) => !expanded)
    if (this.searchExpanded()) {
      setTimeout(() => {
        this.searchInput?.nativeElement?.focus()
      }, 100)
    }
  }

  closeSearch(): void {
    this.searchExpanded.set(false)
    this.searchQuery = ""
    this.searchSuggestions = []
  }

  toggleDockVisibility(): void {
    this.dockVisible.update((visible) => !visible)
    // Emitir evento para que el sidebar lo escuche
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("dockVisibilityChanged", {
          detail: { visible: this.dockVisible() },
        }),
      )
    }
  }

  onSearchInput(event: any): void {
    const query = event.target.value.toLowerCase()
    this.searchQuery = query

    if (query.trim()) {
      this.searchSuggestions = this.defaultSuggestions.filter((suggestion) =>
        suggestion.text.toLowerCase().includes(query),
      )
    } else {
      this.searchSuggestions = []
    }
  }

  selectSuggestion(suggestion: SearchSuggestion): void {
    if (suggestion.route) {
      this.router.navigate([suggestion.route])
    }
    this.closeSearch()
  }

  // Prevenir que el dropdown se cierre cuando se hace click dentro
  onDropdownClick(event: Event): void {
    event.stopPropagation()
  }

  // Manejar clicks en el overlay
  onOverlayClick(event: Event): void {
    // Solo cerrar si el click es realmente en el overlay, no en el dropdown
    const target = event.target as HTMLElement
    const dropdown = document.querySelector(".search-dropdown")

    if (dropdown && !dropdown.contains(target)) {
      this.closeSearch()
    }
  }

  @HostListener("document:keydown", ["$event"])
  onKeyDown(event: KeyboardEvent): void {
    // Cerrar search con ESC
    if (event.key === "Escape" && this.searchExpanded()) {
      event.preventDefault()
      this.closeSearch()
    }

    // Abrir search con Cmd/Ctrl + K
    if ((event.metaKey || event.ctrlKey) && event.key === "k") {
      event.preventDefault()
      this.toggleSearch()
    }
  }

  @HostListener("document:click", ["$event"])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement
    const searchContainer = document.querySelector(".search-container")
    const searchDropdown = document.querySelector(".search-dropdown")

    // Solo cerrar si el click es fuera del contenedor de búsqueda completo
    if (
      this.searchExpanded() &&
      searchContainer &&
      !searchContainer.contains(target) &&
      searchDropdown &&
      !searchDropdown.contains(target)
    ) {
      this.closeSearch()
    }
  }

  getModeIcon(): string {
    const mode = this.themeService.themeConfig().mode
    const isDark = this.themeService.isDarkMode()

    if (mode === "system") {
      return "pi pi-desktop"
    }
    return isDark ? "pi pi-moon" : "pi pi-sun"
  }

  toggleThemeMode(): void {
    this.themeService.toggleMode()
  }

  setThemeMode(mode: "light" | "dark" | "system"): void {
    this.themeService.updateTheme({ mode })
  }

  selectPrimaryColor(color: string): void {
    this.themeService.updateTheme({ primaryColor: color })
  }

  selectSurface(surface: string): void {
    this.themeService.updateTheme({ surface })
  }

  updatePreset(event: any): void {
    this.themeService.updateTheme({ preset: event.value })
  }

  isPrimaryColorSelected(color: string): boolean {
    return this.themeConfigSignal().primaryColor === color
  }

  isSurfaceSelected(surface: string): boolean {
    return this.themeConfigSignal().surface === surface
  }
}
