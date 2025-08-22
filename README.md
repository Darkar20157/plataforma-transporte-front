# ReyLeonV2

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.15.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


Estructura del proyecto:



src/app
├── core/                                # Servicios e infraestructura singleton
│   ├── services/                        # Servicios globales como SidebarService, TokenService
│   ├── guards/                          # Guards globales como AuthGuard
│   ├── interceptors/                    # Interceptores como TokenInterceptor
│   ├── core.module.ts                   # Módulo que centraliza los servicios singleton
│   └── core-routing.module.ts           # (Opcional) si se requiere enrutamiento a nivel core
│
├── layout/                              # Estructura visual persistente del sistema
│   ├── components/                      # Componentes del layout (navbar, sidebar, footer)
│   │   ├── main-layout/
│   │   ├── navbar/
│   │   └── sidebar/
│   └── layout.module.ts
│
├── shared/                              # Elementos reutilizables en toda la aplicación
│   ├── components/                      # Componentes genéricos reutilizables
│   ├── pipes/                           # Pipes compartidos
│   ├── utils/                           # Funciones utilitarias comunes
│   ├── models/                          # Interfaces y tipos globales reutilizables
│   └── shared.module.ts
│
├── features/                            # Funcionalidades organizadas por dominio
│   ├── auth/                            # Módulo de autenticación
│   │   ├── pages/                       # Vistas como Login, Register
│   │   ├── services/                    # auth.service.ts
│   │   ├── guards/                      # guest.guard.ts
│   │   ├── interceptors/               # token.interceptor.ts
│   │   ├── components/                 # login-form, register-form
│   │   ├── interfaces/                 # User, TokenResponse, etc.
│   │   ├── auth.module.ts
│   │   └── auth-routing.module.ts
│   │
│   ├── third-party/                     # Gestión de terceros (clientes, conductores, etc.)
│   │   ├── shared/                      # Recursos compartidos entre submódulos
│   │   │   ├── services/
│   │   │   ├── components/
│   │   │   └── interfaces/
│   │   ├── clients/
│   │   │   ├── pages/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── interfaces/
│   │   │   ├── clients.module.ts
│   │   │   └── clients-routing.module.ts
│   │   ├── drivers/
│   │   ├── owners/
│   │   ├── administrative/
│   │   ├── providers/
│   │   └── third-party.module.ts       # Módulo raíz que centraliza los submódulos
│
│   ├── vehicle-fleet-administration/    # Administración de flota vehicular
│   │   ├── vehicles/
│   │   ├── maintenance/
│   │   ├── documents/
│   │   └── vehicle-fleet-administration.module.ts
│
│   ├── administration-fuec/            # Gestión de FUEC y contratos
│   │   ├── contracts/
│   │   ├── fuecs/
│   │   └── administration-fuec.module.ts
│
│   ├── client/                          # Funcionalidades específicas para el cliente
│   │   ├── analytics/
│   │   ├── reports/
│   │   ├── export/
│   │   └── client.module.ts
│
│   └── dashboard/                       # Reportes o dashboard general (opcional)
│
├── app-routing.module.ts               # Enrutamiento raíz con lazy loading por módulo
├── app.module.ts                       # Módulo raíz de Angular
├── app.component.ts                    # Componente raíz
└── main.ts                             # Punto de entrada de la aplicación

