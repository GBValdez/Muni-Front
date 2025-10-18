# Muni-Front — Angular 18 + Material

Frontend para **Participación Ciudadana** (reportes, votos, usuarios, finanzas).

## Tecnologías

- Angular 18
- Angular Material
- RxJS
- Ruteo protegido con **AuthGuard**
- Servicios HTTP hacia la API `http://localhost:5003`

## Scripts

```bash
npm install
npm start     # ng serve en http://localhost:4200
npm run build # ng build (prod en ./dist)
npm test      # unit tests (si hay)
```

## Configuración de entornos

Edita `src/environments/environment*.ts`:

```ts
export const environment = {
  api: 'http://localhost:5003', // URL base del backend
  key: '123456',
};
```

## Estructura (extracto)

```txt
src/
 ├─ app/
 │   ├─ reports/       # CRUD de reportes
 │   ├─ financial/     # integración presupuestos
 │   └─ utils/         # auth, guards, side-menu, servicios comunes
 ├─ app.routes.ts      # rutas y protección por roles
 └─ environments/      # variables de entorno
```

## Inicio de sesión

`LoginService` → `POST http://localhost:5003/user/login`  
El token se guarda cifrado en **LocalStorage** (`AuthService`).

## Build & Deploy

- **CI**: ver `.github/workflows/node-ci.yml` para compilar y publicar artefactos.
- **Hosting** sugerido: Vercel/Netlify/Render/Pages.
- Configura variable `environment.api` a la URL del backend público.
