import { Injectable, signal, effect, inject } from "@angular/core"
import { DOCUMENT } from "@angular/common"

export interface ThemeConfig {
  primaryColor: string
  surface: string
  preset: string
  mode: "light" | "dark" | "system"
}

@Injectable({
  providedIn: "root",
})
export class ThemeService {
  private readonly THEME_KEY = "app-theme-config"
  private document = inject(DOCUMENT)

  themeConfig = signal<ThemeConfig>({
    primaryColor: "emerald",
    surface: "slate",
    preset: "aura",
    mode: "system",
  })

  isDarkMode = signal<boolean>(false)

  constructor() {
    this.loadThemeConfig()
    this.setupSystemThemeListener()

    effect(() => {
      this.applyTheme(this.themeConfig())
    })
  }

  private loadThemeConfig(): void {
    if (typeof localStorage !== "undefined") {
      const saved = localStorage.getItem(this.THEME_KEY)
      if (saved) {
        this.themeConfig.set(JSON.parse(saved))
      }
    }
    this.updateDarkMode()
  }

  private setupSystemThemeListener(): void {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
      mediaQuery.addEventListener("change", () => {
        if (this.themeConfig().mode === "system") {
          this.updateDarkMode()
        }
      })
    }
  }

  private updateDarkMode(): void {
    const config = this.themeConfig()
    let isDark = false

    if (config.mode === "dark") {
      isDark = true
    } else if (config.mode === "system" && typeof window !== "undefined") {
      isDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    }

    this.isDarkMode.set(isDark)
  }

  private applyTheme(config: ThemeConfig): void {
    if (typeof document !== "undefined") {
      // Aplicar clase dark/light
      this.document.documentElement.classList.toggle("dark", this.isDarkMode())

      // Aplicar variables CSS personalizadas para el color primario
      this.applyPrimaryColorVariables(config.primaryColor)

      // Aplicar variables CSS para la superficie
      this.applySurfaceVariables(config.surface)

      if (typeof localStorage !== "undefined") {
        localStorage.setItem(this.THEME_KEY, JSON.stringify(config))
      }
    }
  }

  private applyPrimaryColorVariables(color: string): void {
    const colorMap: Record<string, any> = {
      emerald: {
        50: "#ecfdf5",
        100: "#d1fae5",
        200: "#a7f3d0",
        300: "#6ee7b7",
        400: "#34d399",
        500: "#10b981",
        600: "#059669",
        700: "#047857",
        800: "#065f46",
        900: "#064e3b",
        950: "#022c22",
      },
      blue: {
        50: "#eff6ff",
        100: "#dbeafe",
        200: "#bfdbfe",
        300: "#93c5fd",
        400: "#60a5fa",
        500: "#3b82f6",
        600: "#2563eb",
        700: "#1d4ed8",
        800: "#1e40af",
        900: "#1e3a8a",
        950: "#172554",
      },
      purple: {
        50: "#faf5ff",
        100: "#f3e8ff",
        200: "#e9d5ff",
        300: "#d8b4fe",
        400: "#c084fc",
        500: "#a855f7",
        600: "#9333ea",
        700: "#7c3aed",
        800: "#6b21a8",
        900: "#581c87",
        950: "#3b0764",
      },
      rose: {
        50: "#fff1f2",
        100: "#ffe4e6",
        200: "#fecdd3",
        300: "#fda4af",
        400: "#fb7185",
        500: "#f43f5e",
        600: "#e11d48",
        700: "#be123c",
        800: "#9f1239",
        900: "#881337",
        950: "#4c0519",
      },
      orange: {
        50: "#fff7ed",
        100: "#ffedd5",
        200: "#fed7aa",
        300: "#fdba74",
        400: "#fb923c",
        500: "#f97316",
        600: "#ea580c",
        700: "#c2410c",
        800: "#9a3412",
        900: "#7c2d12",
        950: "#431407",
      },
      teal: {
        50: "#f0fdfa",
        100: "#ccfbf1",
        200: "#99f6e4",
        300: "#5eead4",
        400: "#2dd4bf",
        500: "#14b8a6",
        600: "#0d9488",
        700: "#0f766e",
        800: "#115e59",
        900: "#134e4a",
        950: "#042f2e",
      },
    }

    const colors = colorMap[color] || colorMap["emerald"]
    const root = this.document.documentElement

    // Aplicar variables CSS
    Object.entries(colors).forEach(([shade, value]) => {
      root.style.setProperty(`--p-primary-${shade}`, value as string)
    })

    // Variables principales
    root.style.setProperty("--p-primary-color", colors[500])
    root.style.setProperty("--p-primary-contrast-color", "#ffffff")
    root.style.setProperty("--p-primary-hover-color", colors[600])
    root.style.setProperty("--p-primary-active-color", colors[700])
  }

  private applySurfaceVariables(surface: string): void {
    const surfaceMap: Record<string, any> = {
      slate: {
        0: "#ffffff",
        50: "#f8fafc",
        100: "#f1f5f9",
        200: "#e2e8f0",
        300: "#cbd5e1",
        400: "#94a3b8",
        500: "#64748b",
        600: "#475569",
        700: "#334155",
        800: "#1e293b",
        900: "#0f172a",
        950: "#020617",
      },
      gray: {
        0: "#ffffff",
        50: "#f9fafb",
        100: "#f3f4f6",
        200: "#e5e7eb",
        300: "#d1d5db",
        400: "#9ca3af",
        500: "#6b7280",
        600: "#4b5563",
        700: "#374151",
        800: "#1f2937",
        900: "#111827",
        950: "#030712",
      },
      zinc: {
        0: "#ffffff",
        50: "#fafafa",
        100: "#f4f4f5",
        200: "#e4e4e7",
        300: "#d4d4d8",
        400: "#a1a1aa",
        500: "#71717a",
        600: "#52525b",
        700: "#3f3f46",
        800: "#27272a",
        900: "#18181b",
        950: "#09090b",
      },
      neutral: {
        0: "#ffffff",
        50: "#fafafa",
        100: "#f5f5f5",
        200: "#e5e5e5",
        300: "#d4d4d4",
        400: "#a3a3a3",
        500: "#737373",
        600: "#525252",
        700: "#404040",
        800: "#262626",
        900: "#171717",
        950: "#0a0a0a",
      },
      stone: {
        0: "#ffffff",
        50: "#fafaf9",
        100: "#f5f5f4",
        200: "#e7e5e4",
        300: "#d6d3d1",
        400: "#a8a29e",
        500: "#78716c",
        600: "#57534e",
        700: "#44403c",
        800: "#292524",
        900: "#1c1917",
        950: "#0c0a09",
      },
    }

    const colors = surfaceMap[surface] || surfaceMap["slate"]
    const root = this.document.documentElement
    const isDark = this.isDarkMode()

    // Aplicar variables CSS para superficie
    Object.entries(colors).forEach(([shade, value]) => {
      root.style.setProperty(`--p-surface-${shade}`, value as string)
    })

    // Variables principales basadas en el modo
    if (isDark) {
      root.style.setProperty("--p-surface-ground", colors[950])
      root.style.setProperty("--p-content-background", colors[900])
      root.style.setProperty("--p-content-border-color", colors[800])
      root.style.setProperty("--p-text-color", colors[50])
      root.style.setProperty("--p-text-muted-color", colors[400])
    } else {
      root.style.setProperty("--p-surface-ground", colors[50])
      root.style.setProperty("--p-content-background", colors[0])
      root.style.setProperty("--p-content-border-color", colors[200])
      root.style.setProperty("--p-text-color", colors[900])
      root.style.setProperty("--p-text-muted-color", colors[500])
    }
  }

  updateTheme(updates: Partial<ThemeConfig>): void {
    this.themeConfig.update((current) => ({ ...current, ...updates }))
    this.updateDarkMode()
  }

  toggleMode(): void {
    const current = this.themeConfig().mode
    let newMode: "light" | "dark" | "system"

    if (current === "light") {
      newMode = "dark"
    } else if (current === "dark") {
      newMode = "system"
    } else {
      newMode = "light"
    }

    this.updateTheme({ mode: newMode })
  }
}
