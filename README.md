# LaserArt - Sitio Web de Grabado Láser

Sitio web para promocionar servicios de grabado láser doméstico con panel de administración integrado.

## Características

- Página principal con secciones de Hero, Servicios, Galería y Contacto
- Panel de administración para gestionar proyectos
- Galería dinámica con filtros por categoría
- Responsive design para todos los dispositivos
- Base de datos Supabase para almacenamiento de proyectos

## Instalación

1. Clona el repositorio:
```bash
git clone <tu-repositorio>
cd laserart
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
   - Copia `.env.example` a `.env`
   - Completa con tus credenciales de Supabase

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

## Configuración de Supabase

El proyecto ya incluye las migraciones necesarias. Si necesitas aplicarlas manualmente:

1. La tabla `projects` ya está creada en tu base de datos
2. Las políticas de seguridad RLS están configuradas
3. Cualquier usuario puede ver los proyectos
4. El panel admin puede agregar/editar/eliminar proyectos

## Uso del Panel Admin

1. Haz clic en el botón de engranaje en la esquina inferior derecha
2. Agrega proyectos con título, descripción, imagen URL, categoría y orden
3. Las imágenes deben ser URLs públicas (puedes usar Imgur, Postimages, etc.)

## Construcción para Producción

```bash
npm run build
```

## Tecnologías

- React + TypeScript
- Vite
- Tailwind CSS
- Supabase
- Lucide React (iconos)

## Personalización

Para personalizar el sitio:
- Edita los datos de contacto en `src/components/Contact.tsx`
- Cambia el nombre del sitio en `src/components/Header.tsx` y `src/components/Footer.tsx`
- Ajusta los colores en las clases de Tailwind (busca `orange-600` para el color principal)
