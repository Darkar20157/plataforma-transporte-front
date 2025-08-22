import { Injectable, signal } from "@angular/core"
import { Role } from "../../features/auth/interfaces/enums/Role"
import { AuthService } from "../../features/auth/services/auth.service"

export interface SubMenuItem {
  icon: string
  text: string
  route: string
}

export interface MenuItem {
  text: string
  icon: string // Agregamos icono para cada menu item
  active: boolean
  subMenu: SubMenuItem[]
}

export interface Heading {
  heading: string
  icon: string
  menu: MenuItem[]
  expanded?: boolean
  role?: Role[]
}

@Injectable({
  providedIn: "root",
})
export class SidebarService {

  isCollapsed = signal<boolean>(false)
  hoveredSection = signal<number | null>(null)

  menuSidebar: Heading[] = [
    {
      heading: "Gestión de Sistema",
      icon: "pi pi-home",
      expanded: true,
      role: [Role.ADMIN],
      menu: [
        {
          text: "Gestión de Usuarios",
          icon: "pi pi-users",
          active: false,
          subMenu: [
            { icon: "pi pi-users", text: "Usuarios", route: "/system-management/users" }
          ]
        }
      ]
    },
    {
      heading: "Gestión de Flota",
      icon: "pi pi-fw pi-car",
      expanded: false,
      role: [Role.ADMIN, Role.EMPLOYEE],
      menu: [
        {
          text: "Gestión de Terceros",
          icon: "pi pi-fw pi-users", // Icono para Gestión de Terceros
          active: false,
          subMenu: [
            { icon: "pi pi-fw pi-users", text: "Clientes", route: "/third-party/clients" },
            { icon: "pi pi-fw pi-user", text: "Conductores", route: "/third-party/drivers" },
            { icon: "pi pi-fw pi-user-plus", text: "Propietarios", route: "/third-party/owners" },
            { icon: "pi pi-fw pi-building", text: "Proveedores", route: "/third-party/providers" },
            { icon: "pi pi-fw pi-briefcase", text: "Administrativos", route: "/third-party/administrative" },
          ],
        },
        {
          text: "Gestión de Vehículos",
          icon: "pi pi-fw pi-car", // Icono para Gestión de Vehículos
          active: false,
          subMenu: [
            { icon: "pi pi-fw pi-car", text: "Vehículos", route: "/vehicle-fleet-administration/vehicles" },
            { icon: "pi pi-fw pi-cog", text: "Mantenimiento", route: "/vehicle-fleet-administration/maintenance" },
            { icon: "pi pi-fw pi-file", text: "Documentos", route: "/vehicle-fleet-administration/documents" },
          ],
        },
      ],
    },
    {
      heading: "Fuec",
      icon: "pi pi-fw pi-chart-bar",
      expanded: false,
      role: [Role.ADMIN, Role.EMPLOYEE],
      menu: [
        {
          text: "Contratos",
          icon: "pi pi-fw pi-chart-line", // Icono para Análisis
          active: false,
          subMenu: [
            { icon: "pi pi-briefcase", text: "Realizar contrato", route: "/administration-fuec/contracts" },
          ],
        },
        {
          text: "Fuecs",
          icon: "pi pi-fw pi-chart-line", // Icono para Análisis
          active: false,
          subMenu: [
            { icon: "pi pi-file-import", text: "Fuec Empresarial", route: "/administration-fuec/fuecs" },
          ],
        },
      ],
    },
    {
      heading: "Reportes",
      icon: "pi pi-fw pi-chart-bar",
      expanded: false,
      role: [],
      menu: [
        {
          text: "Análisis",
          icon: "pi pi-fw pi-chart-line", // Icono para Análisis
          active: false,
          subMenu: [
            { icon: "pi pi-fw pi-chart-line", text: "Dashboard", route: "/client/analytics" },
            { icon: "pi pi-fw pi-calendar", text: "Reportes Mensuales", route: "/client/reports" },
            { icon: "pi pi-fw pi-download", text: "Exportar Datos", route: "/client/export" },
          ],
        },
      ],
    },
  ]

  toggleSidebar(): void {
    this.isCollapsed.update((collapsed) => !collapsed)
    // Cerrar todos los expandidos cuando se colapsa
    if (this.isCollapsed()) {
      this.menuSidebar.forEach((section) => (section.expanded = false))
    }
  }

  toggleMenuItem(headingIndex: number, menuIndex: number): void {
    this.menuSidebar[headingIndex].menu[menuIndex].active = !this.menuSidebar[headingIndex].menu[menuIndex].active
  }

  toggleSection(headingIndex: number): void {
    if (this.isCollapsed()) {
      // En modo colapsado, solo una sección puede estar expandida a la vez
      this.menuSidebar.forEach((section, index) => {
        section.expanded = index === headingIndex ? !section.expanded : false
      })
    }
  }

  toggleMenuItemCollapsed(headingIndex: number, menuIndex: number): void {
    if (this.isCollapsed()) {
      // Cerrar todos los menu items de todas las secciones
      this.menuSidebar.forEach((section, sectionIndex) => {
        section.menu.forEach((menuItem, itemIndex) => {
          if (sectionIndex !== headingIndex || itemIndex !== menuIndex) {
            menuItem.active = false
          }
        })
        // Cerrar otras secciones expandidas
        if (sectionIndex !== headingIndex) {
          section.expanded = false
        }
      })

      // Abrir la sección actual
      this.menuSidebar[headingIndex].expanded = true

      // Toggle del menu item actual
      this.menuSidebar[headingIndex].menu[menuIndex].active = !this.menuSidebar[headingIndex].menu[menuIndex].active
    }
  }

  setHoveredSection(index: number | null): void {
    this.hoveredSection.set(index)
  }

  isSectionExpanded(headingIndex: number): boolean {
    return this.menuSidebar[headingIndex].expanded || false
  }

  closeAllMenuItems(): void {
    this.menuSidebar.forEach((section) => {
      section.menu.forEach((menuItem) => {
        menuItem.active = false
      })
      section.expanded = false
    })
  }

  filterMenuByRole(role: Role): void {
    this.menuSidebar = this.menuSidebar.filter(section =>
      !section.role || section.role.length === 0 || section.role.includes(role)
    );
  }
}
