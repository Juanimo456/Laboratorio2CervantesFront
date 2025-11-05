
  # Página Principal de Productos
## Conectar con el backend (.NET Tiendita)

Este frontend ahora consume la API de Productos expuesta por tu backend ASP.NET Core (Swagger en https://localhost:7244/swagger).

Durante desarrollo, las solicitudes a `/api` se redirigen al backend mediante el proxy de Vite.

Pasos:

1) Define la URL del backend con `VITE_API_BASE`.

  Si usas el backend publicado en Render, ya incluimos `.env.local` y `.env.production` con:

  ```
  VITE_API_BASE=https://laboratorio2cervantes.onrender.com/api
  ```

  Si prefieres usar backend local, elimina o renombra `.env.local` y el cliente usará el proxy de Vite a `https://localhost:7244`.

2) En otra terminal, arranca el frontend:

```powershell
npm install
npm run dev
```

Con esto, las llamadas a:

- GET /api/Productos
- GET /api/Productos/{id}
- POST /api/Productos
- PUT /api/Productos/{id}
- DELETE /api/Productos/{id}

se envían al backend. En desarrollo, si usas proxy local, aceptamos certificado autofirmado (secure:false) en `vite.config.ts`.

Variables opcionales:

- `VITE_API_BASE`: si no quieres usar el proxy, define la URL completa del backend (por ejemplo, `https://laboratorio2cervantes.onrender.com/api` o `https://localhost:7244/api`).

Notas:

- El backend no expone marca/categoría/reseñas; la UI usa valores genéricos para esos campos y filtrar por marca/categoría puede no tener efecto.
- Las imágenes se envían como Base64 (`imagenBase64`) y se convierten a `data:image/*;base64,...` en el cliente.


  This is a code bundle for Página Principal de Productos. The original project is available at https://www.figma.com/design/BXabzMka6JcxtQsGsMy2uh/P%C3%A1gina-Principal-de-Productos.

  ## Running the code

  Run `npm install` to install the dependencies.

  Run `npm run dev` to start the development server.
  