import type { Routes } from "@angular/router"
import { MainLayoutComponent } from "./layout/main-layout/main-layout.component"
import { LoginComponent } from "./features/auth/pages/login.component"
import { authGuard } from "./core/guards/auth.guard"

export const routes: Routes = [
  {
    path: 'login',
    loadChildren: () => import("./features/auth/auth.module").then((m) => m.AuthModule),
  },
  {
    path: "",
    redirectTo: "login",
    pathMatch: "full",
  },
  {
    path: "system-management",
    component: MainLayoutComponent,
    children: [
      {
        path: "users",
        loadChildren: () => import("./features/system-management/users/users.module").then((m) => m.UsersModule),
      }
    ],
    canActivate: [authGuard]
  },
  {
    path: "third-party",
    component: MainLayoutComponent,
    children: [
      {
        path: "clients",
        loadChildren: () => import("./features/third-party/client/client.module").then((m) => m.ClientModule),
      },
      {
        path: "drivers",
        loadChildren: () => import("./features/third-party/driver/driver.module").then((m) => m.DriverModule),
      },
      {
        path: "owners",
        loadChildren: () => import("./features/third-party/owner/owner.module").then((m) => m.OwnerModule),
      },
      {
        path: "providers",
        loadChildren: () => import("./features/third-party/provider/provider.module").then((m) => m.ProviderModule),
      },
      {
        path: "administrative",
        loadChildren: () => import("./features/third-party/administrative/administrative.module").then((m) => m.AdministrativeModule),
      },
    ],
    canActivate: [authGuard]
  },
  {
    path: 'vehicle-fleet-administration',
    component: MainLayoutComponent,
    children: [
      {
        path: 'vehicles',
        loadChildren: () => import("./features/vehicle-fleet-administration//vehicle/vehicle.module").then((m) => m.VehicleModule),
      }
    ],
    canActivate: [authGuard]
  },
  {
    path: "administration-fuec",
    component: MainLayoutComponent,
    children: [
      {
        path: "contracts",
        loadChildren: () => import("./features/fuec-administration/contract/contract.module").then((m) => m.ContractModule),
      },
      {
        path: "fuecs",
        loadChildren: () => import("./features/fuec-administration/fuec/fuec.module").then((m) => m.FuecModule),
      }
    ],
    canActivate: [authGuard]
  },
  {
    path: "**",
    redirectTo: "/login",
  },
]
