# Instrucciones para Raspberry Pi

Este proyecto está optimizado para ejecutarse en Raspberry Pi. Sigue estas instrucciones para configurarlo.

## Requisitos

- Raspberry Pi 3 o superior
- Raspbian OS (Debian-based)
- Node.js 18 o superior
- 2GB de RAM mínimo (recomendado 4GB)

## Instalación en Raspberry Pi

### 1. Actualizar el sistema

```bash
sudo apt update
sudo apt upgrade -y
```

### 2. Instalar Node.js

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

Verifica la instalación:
```bash
node --version
npm --version
```

### 3. Clonar e instalar el proyecto

```bash
git clone <tu-repositorio>
cd laserart-website
npm install
```

### 4. Configurar variables de entorno

```bash
cp .env.example .env
nano .env
```

Completa con tus credenciales de Supabase.

### 5. Construir para producción

```bash
npm run build
```

## Opciones de Ejecución

### Opción 1: Servidor de desarrollo (para pruebas)

```bash
npm run dev
```

El servidor estará disponible en: `http://<IP-de-tu-raspberry>:5173`

### Opción 2: Servidor de producción con servidor simple

Instala un servidor HTTP estático:

```bash
sudo npm install -g serve
```

Sirve los archivos construidos:

```bash
serve -s dist -l 3000
```

El sitio estará disponible en: `http://<IP-de-tu-raspberry>:3000`

### Opción 3: Usar Nginx (recomendado para producción)

Instala Nginx:

```bash
sudo apt install nginx -y
```

Crea la configuración:

```bash
sudo nano /etc/nginx/sites-available/laserart
```

Agrega esta configuración:

```nginx
server {
    listen 80;
    server_name _;

    root /home/pi/laserart-website/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript;
}
```

Activa la configuración:

```bash
sudo ln -s /etc/nginx/sites-available/laserart /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

El sitio estará disponible en: `http://<IP-de-tu-raspberry>`

## Ejecutar al inicio (autostart)

Para que la aplicación se ejecute automáticamente al iniciar la Raspberry Pi:

### Con systemd (para servidor con 'serve')

Crea un servicio:

```bash
sudo nano /etc/systemd/system/laserart.service
```

Contenido:

```ini
[Unit]
Description=LaserArt Website
After=network.target

[Service]
Type=simple
User=pi
WorkingDirectory=/home/pi/laserart-website
ExecStart=/usr/bin/serve -s dist -l 3000
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Activa el servicio:

```bash
sudo systemctl daemon-reload
sudo systemctl enable laserart
sudo systemctl start laserart
```

## Optimizaciones para Raspberry Pi

El proyecto ya incluye:

- Minificación del código JavaScript
- Eliminación de console.logs en producción
- Code splitting (vendor y supabase separados)
- Configuración del servidor para escuchar en todas las interfaces (0.0.0.0)
- Compresión Gzip en Nginx

## Acceso desde otros dispositivos

Para acceder al sitio desde otros dispositivos en tu red local:

1. Encuentra la IP de tu Raspberry Pi:
```bash
hostname -I
```

2. Accede desde cualquier navegador en tu red:
```
http://<IP-de-tu-raspberry>
```

## Troubleshooting

### Error de memoria

Si encuentras errores de memoria durante el build:

```bash
NODE_OPTIONS="--max-old-space-size=2048" npm run build
```

### Puerto ocupado

Si el puerto está ocupado, cámbialo en `vite.config.ts` o usa otro puerto:

```bash
serve -s dist -l 8080
```

### Permiso denegado

Si tienes problemas de permisos:

```bash
sudo chown -R pi:pi /home/pi/laserart-website
```
