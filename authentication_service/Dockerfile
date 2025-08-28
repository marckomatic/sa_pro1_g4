# Usa una imagen base de Node.js ligera y segura
FROM node:22-alpine

# Establece el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia los archivos de dependencias e instálalas primero
# Esto aprovecha el caché de Docker para acelerar futuras construcciones
COPY package*.json ./
RUN npm install

# Copia el resto del código de tu aplicación
COPY . .

# Expone el puerto que definiste en tus variables de entorno (4001)
EXPOSE 4001

# El comando para iniciar tu servidor
# Asegúrate de que tu script de inicio en package.json se llame "start"
CMD ["npm", "start"]