# --- Etapa 1: Construcción (Build) ---
# Usamos una imagen de Node para instalar dependencias y compilar el proyecto
FROM node:22-alpine as builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# Este comando crea la carpeta 'build' (o 'dist') con los archivos estáticos
RUN npm run build

# --- Etapa 2: Servidor de Producción (Serve) ---
# Usamos un servidor web Nginx, que es muy ligero y eficiente
FROM nginx:stable-alpine

# Copiamos los archivos compilados de la etapa anterior a la carpeta de Nginx
# Asegúrate de que tu comando de build genere una carpeta 'build'. Si es 'dist', cámbialo aquí.
COPY --from=builder /app/build /usr/share/nginx/html

# Copiamos nuestra configuración personalizada de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponemos el puerto 80, que es el puerto por defecto de Nginx
EXPOSE 80

# El comando para iniciar Nginx (ya viene preconfigurado en la imagen)
CMD ["nginx", "-g", "daemon off;"]