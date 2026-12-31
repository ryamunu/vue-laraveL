# Overskull Frontend — Vue.js 3

## Demo interactiva

[Abrir demo en GitHub Pages](https://ryamunu.github.io/vue-laraveL/)

La demo usa datos de ejemplo en el navegador. Permite explorar el panel y crear, editar o eliminar productos y categorías. Los cambios se guardan localmente y se pueden restablecer desde la propia demo. No se conecta a Laravel.

Para generar la versión estática se ejecuta `npm run build:demo`. El resultado se guarda en `docs/` para publicarlo con GitHub Pages desde la rama principal.

Frontend SPA para la gestión de productos y categorías. Prueba técnica Full Stack.

## Requisitos Previos

- **Node.js** >= 22.x
- **npm** >= 10.x
- **Backend Laravel** corriendo en `http://localhost:8000`

## Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/ryamunu/vue-laraveL.git vue-frontend
cd vue-frontend

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

## Vistas

| Ruta | Vista | Descripción |
|------|-------|-------------|
| `/` | Dashboard | Resumen general con estadísticas |
| `/products` | Lista de Productos | Tabla CRUD con acciones |
| `/products/create` | Formulario Producto | Crear nuevo producto |
| `/products/:id/edit` | Formulario Producto | Editar producto existente |
| `/categories` | Lista de Categorías | Tabla CRUD con modal inline |

## Estructura del Proyecto

```
vue-frontend/
├── src/
│   ├── components/
│   │   ├── LoadingSpinner.vue
│   │   └── ToastNotification.vue
│   ├── views/
│   │   ├── DashboardView.vue
│   │   ├── ProductListView.vue
│   │   ├── ProductFormView.vue
│   │   └── CategoryListView.vue
│   ├── stores/
│   │   ├── productStore.ts
│   │   └── categoryStore.ts
│   ├── services/
│   │   ├── axios.ts
│   │   ├── productService.ts
│   │   └── categoryService.ts
│   ├── router/
│   │   └── index.ts
│   ├── utils/
│   │   └── toast.ts
│   ├── App.vue
│   ├── main.ts
│   └── style.css
└── README.md
```

## Tecnologías

- **Vue 3** — Composition API con `<script setup>`
- **Pinia** — State Management
- **Vue Router** — Enrutamiento SPA
- **Axios** — Cliente HTTP con interceptores globales
- **Tailwind CSS** — Framework de estilos utilitarios
- **TypeScript** — Tipado estático
- **Vite** — Bundler y dev server

## Manejo de Estados y Errores

### Estados de cada solicitud HTTP
- **Loading**: Spinner visual mientras se procesa la petición.
- **Success**: Toast verde con mensaje de confirmación.
- **Error**: Toast rojo con mensaje descriptivo del error.

### Interceptor Global de Axios
Se configura en `src/services/axios.ts`:
- Detecta errores de red (sin conexión al backend).
- Maneja respuestas 4xx (validación, no encontrado).
- Maneja respuestas 5xx (error del servidor).

### Validaciones del Frontend
- Campo nombre requerido.
- Precio numérico y mayor que 0.
- Stock no negativo.
- Categoría obligatoria.

Los errores del servidor (422) se muestran inline en los campos del formulario.

## Scripts Disponibles

```bash
npm run dev       # Servidor de desarrollo
npm run build     # Build de producción
npm run preview   # Preview del build
npm run type-check # Verificación de tipos TypeScript
```
