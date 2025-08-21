# Nombre del Proyecto

## Especificación de Requisitos

### Requisitos Funcionales

### RF-01 — Registro de usuario

| Campo                   | Contenido                                                                                     |
|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El usuario podrá registrarse en la plataforma utilizando sus datos: nombre, apellido, correo, nombre de usuario, teléfono, dirección, fecha de nacimiento, departamento, sexo, foto de perfil y una lista de categorías de afinidad de contenido.                                    |
| Actor                   | Usuario                                                                                                                                                                                                                                                                            |
| Disparador              | El usuario selecciona la opción de registrarse y completa el formulario de alta.                                                                                                                                                                                                   |
| Precondiciones          | No existir una cuenta previa asociada al mismo correo o nombre de usuario; la plataforma disponible. Se enviará un correo de confirmación para que el usuario confirme su cuenta.                                                                                                                                                                           |
| Flujo básico            | 1 El usuario ingresa los datos solicitados. <br> 2 Envía el formulario de registro. <br> 3 El sistema valida formato y obligatoriedad según reglas vigentes. <br> 4 El sistema crea el perfil y almacena los datos y categorías de afinidad. <br> 5 Se retorna confirmación de envío de correo. 6 El usuario accede al link de confirmación desde su correo. |
| Postcondiciones         | Perfil de usuario creado y datos persistidos con su lista de categorías de afinidad asociada.                                                                                                                                                                                      |
| Criterios de aceptación | Se considera cumplido cuando la plataforma permite registrar usuarios capturando todos los campos indicados, responde éxito al almacenar correctamente y enviar el correo de confirmación y rechaza entradas inválidas o incompletas conforme a las reglas de validación definidas.                                     |


### RF-02 — Login de usuario

| Campo                   | Contenido                                                                                                                                                                                                                 |
|-------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El usuario puede iniciar sesión como consumidor si y solo si se registró previamente, tiene su cuenta confirmada y el nombre de usuario o correo coincide con su contraseña.                                              |
| Actor                   | Usuario (consumidor)                                                                                                                                                                                                      |
| Disparador              | El usuario ingresa su identificador (nombre de usuario o correo) y contraseña y envía el formulario de inicio de sesión.                                                                                                  |
| Precondiciones          | La cuenta existe y está confirmada; la plataforma está disponible.                                                                                                                                                        |
| Flujo básico            | 1) El usuario ingresa identificador y contraseña. <br> 2) El sistema verifica existencia de la cuenta. <br> 3) El sistema valida que la cuenta esté confirmada. <br> 4) El sistema valida que las credenciales coinciden. <br> 5) El sistema inicia sesión y retorna confirmación. |
| Postcondiciones         | Sesión iniciada para el usuario (p. ej., token o sesión activa disponible para las siguientes operaciones).                                                                                                               |
| Criterios de aceptación | Se considera cumplido cuando solo se permite el acceso a cuentas confirmadas con credenciales correctas y se rechaza con mensaje de error claro cualquier intento con credenciales inválidas, cuenta inexistente o no confirmada.                               |



### RF-03 — Acceso con cuenta gratuita

| Campo                   | Contenido                                                                                                                                                                                                                                  |
|-------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | Al registrarse, el usuario obtiene una cuenta de tipo gratuita que le permite acceder al contenido con limitaciones predefinidas.                                                                                                          |
| Actor                   | Usuario                                                                                                                                                                                                                                    |
| Disparador              | Completar el registro (y posterior acceso a la plataforma).                                                                                                                                                                                |
| Precondiciones          | Cuenta creada (y confirmada según políticas de la plataforma); sesión iniciada.                                                                                                                                                           |
| Flujo básico            | 1) Tras el registro, el sistema asigna por defecto el plan gratuito al perfil del usuario. <br> 2) El usuario navega y accede al contenido permitido por su plan. <br> 3) El sistema aplica las limitaciones configuradas del plan gratuito. |
| Postcondiciones         | Perfil del usuario con plan gratuito activo y políticas de acceso limitadas aplicadas.                                                                                                                                                     |
| Criterios de aceptación | Se considera cumplido cuando: a) todo usuario nuevo queda con plan gratuito asignado automáticamente; b) puede acceder al contenido permitido por dicho plan; c) cualquier acceso que exceda las limitaciones es bloqueado con mensaje claro. |


### RF-04 — Actualización a suscripción premium

| Campo                   | Contenido                                                                                                                                                                                                                  |
|-------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El usuario podrá actualizar su cuenta desde el plan gratuito a una suscripción premium.                                                                                                                                    |
| Actor                   | Usuario                                                                                                                                                                                                                    |
| Disparador              | El usuario selecciona la opción de suscribirse/actualizar a premium y confirma el proceso.                                                                                                                                |
| Precondiciones          | Cuenta activa en plan gratuito; plan premium disponible.                                                                                                                                |
| Flujo básico            | 1) El usuario elige el plan premium. <br> 2) El sistema muestra precio, términos y método(s) de pago. <br> 3) El usuario confirma y proporciona los datos requeridos. <br> 4) El sistema procesa la solicitud. <br> 5) Se activa el plan premium. |
| Postcondiciones         | Cuenta del usuario con plan premium activo; registro de fecha de activación; permisos y límites actualizados.                                                                                       |
| Criterios de aceptación | Se considera cumplido cuando, tras la confirmación y aprobación , el plan premium queda activo de inmediato; si el pago falla o se cancela, no se cambia el plan y se informa el motivo al usuario.    |


### RF-05 — Edición de datos de cuenta

| Campo                   | Contenido                                                                                                                                                                                                 |
|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El usuario podrá editar en cualquier momento sus datos de cuenta (p. ej., correo, teléfono, dirección y demás campos permitidos del perfil).                                                              |
| Actor                   | Usuario                                                                                                                                                                                                    |
| Disparador              | El usuario accede a la sección de perfil y guarda cambios.                                                                                                                                                 |
| Precondiciones          | Sesión iniciada; la cuenta existe y está activa.                                                                                                                                                           |
| Flujo básico            | 1) El usuario abre su perfil. <br> 2) Modifica los campos deseados. <br> 3) El sistema valida formato y obligatoriedad. <br> 4) El sistema persiste los cambios. <br> 5) Se muestra confirmación de edición. |
| Postcondiciones         | Datos del perfil actualizados y visibles en la cuenta del usuario.                                                                                                                                         |
| Criterios de aceptación | Se considera cumplido cuando el sistema permite actualizar correo, teléfono, dirección y demás campos permitidos, valida entradas inválidas con mensajes claros y persiste cambios exitosos sin inconsistencias. |


### RF-06 — Gestión de perfiles del hogar

| Campo                   | Contenido                                                                                                                                                                                                                                       |
|-------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El usuario podrá crear hasta 5 perfiles, borrar y cambiar entre ellos para que distintas personas de su hogar accedan a catálogos con preferencias diferentes y mantengan historial de consumo independiente.                                    |
| Actor                   | Usuario                                                                                                                                                                                                                                         |
| Disparador              | El usuario ingresa a la sección de “Perfiles” y selecciona crear, cambiar o borrar un perfil.                                                                                                                                                  |
| Precondiciones          | Sesión iniciada; cuenta activa.                                                                                                                                                                                                                 |
| Flujo básico            | 1) Crear: el usuario define nombre (y opcionalmente avatar y preferencias) y guarda. <br> 2) Cambiar: el usuario selecciona un perfil activo para navegar. <br> 3) Borrar: el usuario elige un perfil y confirma su eliminación.               |
| Postcondiciones         | Perfiles creados/actualizados/eliminados según la acción; el perfil activo determina preferencias visibles y el historial que se registra a partir de ese momento.                                                                               |
| Criterios de aceptación | Se considera cumplido cuando: a) no se permite crear más de 5 perfiles; b) se puede cambiar el perfil activo y la navegación refleja sus preferencias; c) cada perfil mantiene historial independiente; d) al borrar un perfil solo se elimina su información sin afectar a los demás. |


### RF-07 — Administración de usuarios (alta, bloqueo y eliminación)

| Campo                   | Contenido                                                                                                                                                                                                                   |
|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El administrador será capaz de agregar nuevos usuarios, eliminar usuarios existentes o bloquearlos.                                                                                                                         |
| Actor                   | Administrador                                                                                                                                                                                                               |
| Disparador              | El administrador accede al panel de gestión de usuarios y selecciona la acción correspondiente (agregar, bloquear, eliminar).                                                                                               |
| Precondiciones          | Sesión iniciada con rol de administrador; plataforma disponible.                                                                                                                                                             |
| Flujo básico            | 1) Agregar: el administrador ingresa los datos requeridos y confirma la creación. <br> 2) Bloquear: el administrador selecciona un usuario y aplica el estado bloqueado. <br> 3) Eliminar: el administrador confirma la eliminación del usuario. |
| Postcondiciones         | Usuario creado, bloqueado o eliminado según la acción ejecutada.                                                                                                                                                            |
| Criterios de aceptación | Se considera cumplido cuando solo un administrador puede realizar estas acciones y, tras bloquear o eliminar, el usuario afectado no puede acceder a la plataforma; las operaciones exitosas muestran confirmación y las inválidas se rechazan con mensaje claro. |

### RF-08 — Gestión de descuentos y promociones

| Campo                   | Contenido                                                                                                                                                                                                                                   |
|-------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El administrador será capaz de crear, modificar o eliminar descuentos y promociones para los usuarios.                                                                                                                                       |
| Actor                   | Administrador                                                                                                                                                                                                                               |
| Disparador              | El administrador accede al módulo de “Descuentos y promociones” y selecciona crear, editar o eliminar.                                                                                                                                      |
| Precondiciones          | Sesión iniciada con rol de administrador; plataforma disponible.                                                                                                                                                                            |
| Flujo básico            | 1) Crear: define nombre, tipo de descuento (porcentaje o monto fijo), valor y vigencia (inicio/fin); guarda. <br> 2) Modificar: selecciona una promoción existente, actualiza campos y guarda. <br> 3) Eliminar: selecciona una promoción y confirma su eliminación. |
| Postcondiciones         | Descuentos o promociones creados, actualizados o eliminados según la acción; los cambios se reflejan en la aplicación donde corresponda.                     |
| Criterios de aceptación | Se considera cumplido cuando solo un administrador puede realizar estas acciones;; al eliminar deja de aplicarse de inmediato; operaciones válidas muestran confirmación y las inválidas se rechazan con mensaje claro.        |


### RF-09 — Seguimiento y gestión de reportes de usuarios

| Campo                   | Contenido                                                                                                                                                                                                                                                                      |
|-------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El administrador podrá dar seguimiento a usuarios reportados y gestionar los reportes asociados (p. ej., bloquear/desbloquear cuentas, aplicar/quitar descuentos u otras medidas).                                                                                             |
| Actor                   | Administrador                                                                                                                                                                                                                                                                  |
| Disparador              | El administrador accede al módulo de “Reportes” y selecciona un reporte o un usuario reportado.                                                                                                                                                                                |
| Precondiciones          | Sesión iniciada con rol de administrador; existen reportes registrados en el sistema.                                                                                                                                                                                          |
| Flujo básico            | 1) Listar usuarios reportados y/o reportes abiertos. <br> 2) Ver detalle del reporte |
| Postcondiciones         | Reporte actualizado con su estado y acciones aplicadas; historial de acciones y notas registrado para auditoría.                                                                                                                                                               |
| Criterios de aceptación | Se considera cumplido cuando: a) se pueden listar y filtrar reportes por estado de usuario;                   |


### RF-10 — Gestión de contenido por plan y categorías

| Campo                   | Contenido                                                                                                                                                                                                                                             |
|-------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El gestor de contenido podrá agregar contenido y asignarlo a tipos de usuario (p. ej., gratuito), agregar categorías al contenido y editar sus valores, incluyendo ventanas de disponibilidad por fechas.                                              |
| Actor                   | Gestor de contenido                                                                                                                                                                                                                                   |
| Disparador              | El gestor accede al módulo de “Contenido” y selecciona crear o editar.                                                                                                                                                                               |
| Precondiciones          | Sesión iniciada con rol de gestor de contenido; taxonomía de categorías disponible.                                                                                                                                                                  |
| Flujo básico            | 1) Crear contenido con título, descripción y archivo(s). <br> 2) Definir público objetivo por tipo de plan (p. ej., gratuito). <br> 3) Asignar una o más categorías. <br> 4) Configurar disponibilidad (fecha inicio/fin). <br> 5) Guardar cambios. |
| Postcondiciones         | Contenido creado/actualizado con categorías y reglas de disponibilidad aplicadas al/los tipo(s) de usuario definidos.                                                                                                                                 |
| Criterios de aceptación | Se considera cumplido cuando: a) se puede asignar contenido a tipo(s) de usuario (incluyendo gratuito); b) se pueden agregar/editar categorías; c) la disponibilidad por fechas restringe el acceso fuera de la ventana configurada; d) se confirma la operación o se muestra error claro. |


### RF-11 — Carga masiva de contenido

| Campo                   | Contenido                                                                                                                                                                                                                   |
|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El gestor de contenido dispone de un módulo para subir contenido de manera masiva.                                                                                                                                          |
| Actor                   | Gestor de contenido                                                                                                                                                                                                          |
| Disparador              | El gestor accede al módulo de carga masiva y selecciona un archivo para importar.                                                                                                                                           |
| Precondiciones          | Sesión iniciada con rol de gestor; formato de archivo soportado (p. ej., CSV/XLSX/JSON) y estructura válida; catálogos/taxonomías disponibles.                                                                             |
| Flujo básico            | 1) (Opcional) Descargar plantilla. <br> 2) Preparar archivo con registros. <br> 3) Cargar archivo. <br> 4) El sistema valida estructura y campos obligatorios y muestra previsualización. <br> 5) Confirmar importación. <br> 6) Registrar resultados. |
| Postcondiciones         | Contenido creado/actualizado en lote; registro de resultado con conteo de insertados, actualizados y rechazados y sus motivos.                                                                                              |
| Criterios de aceptación | Se considera cumplido cuando se pueden importar múltiples registros en una sola operación, se validan y rechazan filas inválidas con mensajes claros (sin afectar las válidas) y se genera un resumen de la carga realizada. |

### RF-12 — Login diferenciado para gestor y administrador

| Campo                   | Contenido                                                                                                                                                                                                                   |
|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | Existe un login distinto para los tipos de usuario Gestor de Contenido y Administrador, separado del login de consumidores.                                                                                                  |
| Actor                   | Gestor de contenido; Administrador                                                                                                                                                                                           |
| Disparador              | El usuario de backoffice accede al portal/endpoint de administración e ingresa sus credenciales.                                                                                                                            |
| Precondiciones          | Cuenta existente con el rol correspondiente (gestor o administrador); cuenta confirmada; plataforma disponible.                                                                                                             |
| Flujo básico            | 1) Navegar al login de backoffice. <br> 2) Ingresar usuario/contraseña. <br> 3) El sistema valida credenciales y rol. <br> 4) Se inicia sesión en la consola con los permisos del rol.                                      |
| Postcondiciones         | Sesión iniciada en backoffice con el rol adecuado y acceso a los módulos permitidos para dicho rol.                                                                                                                         |
| Criterios de aceptación | Se considera cumplido cuando: a) el acceso a backoffice solo es posible mediante el login diferenciado; b) el login de consumidores no permite acceso a backoffice; c) intentos con rol incorrecto son rechazados con mensaje claro; d) los permisos se aplican por rol. |

### RF-13 — Visualización de catálogo por secciones con carruseles

| Campo                   | Contenido                                                                                                                                                                                                                                                                                                                                                                         |
|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El usuario consumidor registrado podrá visualizar el catálogo organizado en secciones: Vistos recientemente, Más populares, Top 15, Recientemente agregados, Ver otra vez y una sección de Géneros (categorías). Cada sección mostrará su contenido mediante un carrusel.                                                                                                          |
| Actor                   | Usuario (consumidor registrado)                                                                                                                                                                                                                                                                                                                                                   |
| Disparador              | El usuario accede a la página principal de catálogo estando autenticado.                                                                                                                                                                                                                                                                                                          |
| Precondiciones          | Sesión iniciada; existe contenido disponible en el sistema (y, para secciones personalizadas, historial del perfil activo).                                                                                                                                                                                                                                                       |
| Flujo básico            | 1) El sistema consulta las colecciones para cada sección. <br> 2) Para cada sección con contenido, renderiza un carrusel con tarjetas (título/imagen). <br> 3) El usuario navega el carrusel con controles (anterior/siguiente). <br> 4) Al seleccionar un ítem, se abre su ficha/detalle.                                                                                       |
| Postcondiciones         | Secciones visibles con su contenido correspondiente; navegación fluida por carruseles y registro de interacción para alimentar Vistos recientemente y Ver otra vez del perfil activo.                                                                                                                                                                                             |
| Criterios de aceptación | a) Cada sección se muestra solo si tiene contenido; si no, se oculta. <br> b) Top 15 lista exactamente 15 elementos (o menos si no hay suficientes). <br> c) Recientemente agregados se ordena por fecha de alta descendente; Más populares por métricas de popularidad; Vistos recientemente por fecha de visualización; Ver otra vez según historial del perfil. <br> d) Los carruseles permiten desplazamiento y selección sin errores. |


### RF-14 — Navegación por categorías (géneros)

| Campo                   | Contenido                                                                                                                                                                                                 |
|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El usuario consumidor registrado podrá acceder a una sección de categorías (géneros) para explorar el contenido disponible por cada género.                                                                |
| Actor                   | Usuario (consumidor registrado)                                                                                                                                                                           |
| Disparador              | El usuario selecciona la opción “Categorías”/“Géneros” desde la navegación.                                                                                                                               |
| Precondiciones          | Sesión iniciada; existen categorías configuradas con contenido asociado.                                                                                                                                  |
| Flujo básico            | 1) El sistema muestra el listado de géneros disponibles. <br> 2) El usuario selecciona un género. <br> 3) Se despliega el contenido del género elegido (lista, grid o carrusel) con opciones de ordenar/filtrar si aplica. |
| Postcondiciones         | Se registra la navegación para personalización futura (p. ej., vistos recientemente) y queda visible el catálogo filtrado por el género seleccionado.                                                     |
| Criterios de aceptación | a) La sección de categorías es accesible desde la navegación principal. b) Solo se listan géneros con contenido (o se muestra estado vacío informativo). c) Al elegir un género, se presenta su contenido sin errores. |

### RF-15 — Visualización de detalle de contenido

| Campo                   | Contenido                                                                                                                                                                                                                                       |
|-------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | Al hacer clic sobre un contenido, se abrirá la sección de visualización que, por ahora, mostrará únicamente: título del contenido, imágenes previas, un resumen e información relevante (p. ej., géneros, duración, fecha de publicación, clasificación, idioma).                    |
| Actor                   | Usuario (consumidor registrado)                                                                                                                                                                                                                |
| Disparador              | Clic en una tarjeta/ítem de contenido desde catálogo o categorías.                                                                                                                                                                             |
| Precondiciones          | Sesión iniciada; el contenido existe y es accesible según el plan del usuario; metadatos e imágenes disponibles.                                                                                                                               |
| Flujo básico            | 1) Capturar clic del usuario. <br> 2) Consultar metadatos del contenido. <br> 3) Renderizar la vista de detalle con título, imágenes previas, resumen e información relevante. <br> 4) Habilitar navegación para volver a la lista/carrusel previo.                                |
| Postcondiciones         | Se registra la visita del contenido para el perfil activo (vistos recientemente/ver otra vez).                                                                                                                                                  |
| Criterios de aceptación | a) La vista muestra, como mínimo, título, imágenes previas, resumen e información relevante. <br> b) Si falta alguna imagen, se muestra un placeholder. <br> c) Si el contenido no existe o no es accesible, se presenta un mensaje de error claro y no se rompe la navegación. |


### RF-16 — Recomendación destacada en portada

| Campo                   | Contenido                                                                                                                                                                                                                          |
|-------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | Al entrar a la aplicación se mostrará una recomendación con imagen en grande, título y breve descripción; al hacer clic, llevará a la sección de visualización (detalle) de ese contenido.                                         |
| Actor                   | Usuario (consumidor registrado)                                                                                                                                                                                                    |
| Disparador              | Ingreso a la aplicación / carga de la página principal.                                                                                                                                                                            |
| Precondiciones          | Sesión iniciada; existe al menos un contenido marcado como “recomendado” con imagen, título y descripción disponibles; el contenido es accesible según el plan del usuario.                                                       |
| Flujo básico            | 1) Cargar portada. <br> 2) Renderizar módulo de recomendación con imagen grande, título y descripción. <br> 3) Al hacer clic en la recomendación, navegar a la vista de detalle del contenido.                                     |
| Postcondiciones         | Se registra la interacción (impresión/clic) para el perfil activo; el usuario queda en la vista de detalle del contenido.                                                                                                          |
| Criterios de aceptación | a) La recomendación se muestra solo si hay contenido recomendado válido; de lo contrario, el módulo se oculta o muestra placeholder. <br> b) El clic navega correctamente a la vista de detalle. <br> c) No se rompe la navegación. |

### RF-17 — Favoritos del usuario

| Campo                   | Contenido                                                                                                                                                                                                                                       |
|-------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El usuario podrá agregar contenido a favoritos y acceder a una sección dedicada donde se listan todos sus favoritos guardados.                                                                                                                  |
| Actor                   | Usuario (consumidor registrado, por perfil activo)                                                                                                                                                                                              |
| Disparador              | Clic en “Agregar a favoritos”/icono en tarjetas o en la vista de detalle; acceso a la sección “Favoritos” desde la navegación.                                                                                                                 |
| Precondiciones          | Sesión iniciada; contenido existente y accesible según el plan; perfil activo seleccionado.                                                                                                                                                     |
| Flujo básico            | 1) El usuario marca/desmarca un contenido como favorito (toggle). <br> 2) El sistema persiste la relación (perfil–contenido) y actualiza el estado visual. <br> 3) En la sección “Favoritos”, se listan los ítems guardados con opciones de abrir o quitar. |
| Postcondiciones         | Favorito añadido o removido para el perfil activo; la sección “Favoritos” refleja los cambios inmediatamente.                                                                                                                                    |
| Criterios de aceptación | a) No se permiten duplicados del mismo contenido por perfil. <br> b) Quitar de favoritos lo elimina de la lista. <br> c) La sección “Favoritos” es accesible y muestra los ítems ordenados por fecha de agregado (recientes primero). <br> d) Si no hay favoritos, se muestra estado vacío informativo. |

### RF-18 — Lista “Ver más tarde”

| Campo                   | Contenido                                                                                                                                                                                                                                       |
|-------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | El usuario podrá agregar contenido a “Ver más tarde” y acceder a una lista dedicada con los elementos guardados para ver posteriormente.                                                                                                        |
| Actor                   | Usuario (consumidor registrado, por perfil activo)                                                                                                                                                                                              |
| Disparador              | Clic en “Ver más tarde” (toggle) en tarjetas o en la vista de detalle; acceso a la sección “Ver más tarde” desde la navegación.                                                                                                                |
| Precondiciones          | Sesión iniciada; contenido existente y accesible según el plan; perfil activo seleccionado.                                                                                                                                                     |
| Flujo básico            | 1) El usuario marca/desmarca un contenido como “Ver más tarde”. <br> 2) El sistema persiste la relación (perfil–contenido) y actualiza el estado visual. <br> 3) En la sección “Ver más tarde”, se listan los ítems guardados con opción de abrir o quitar. |
| Postcondiciones         | Contenido añadido o removido de la lista “Ver más tarde” para el perfil activo; la sección refleja los cambios inmediatamente.                                                                                                                  |
| Criterios de aceptación | a) No se permiten duplicados del mismo contenido por perfil. <br> b) Quitar el contenido lo elimina de la lista. <br> c) La sección “Ver más tarde” ordena por fecha de agregado (recientes primero). <br> d) Si la lista está vacía, se muestra estado informativo. |


### RF-19 — Cierre de sesión (logout)

| Campo                   | Contenido                                                                                                                                                                                                                     |
|-------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descripción             | Todos los tipos de usuario con sesión activa podrán salir de la aplicación mediante un botón de “Cerrar sesión”.                                                                                                              |
| Actor                   | Usuario (consumidor, gestor de contenido, administrador)                                                                                                                                                                      |
| Disparador              | Clic en el botón/enlace de “Cerrar sesión” en la interfaz.                                                                                                                                                                    |
| Precondiciones          | Sesión iniciada.                                                                                                                                                                                                              |
| Flujo básico            | 1) El usuario hace clic en “Cerrar sesión”. <br> 2) El sistema invalida la sesión/token (y refresh, si aplica). <br> 3) Se limpia el estado local (cookies/almacenamiento). <br> 4) Se redirige a la pantalla pública/login. |
| Postcondiciones         | Sesión finalizada; no es posible acceder a recursos protegidos sin volver a autenticarse.                                                                                                                                     |
| Criterios de aceptación | a) Tras el logout, cualquier intento de usar el token anterior es rechazado. <br> b) La interfaz ya no muestra opciones de usuario autenticado. <br> c) Se redirige correctamente a la vista pública o de inicio de sesión.  |



### Requisitos No Funcionales

### RNF-1 — Hasheo de Contraseñas


| Campo                  | Contenido |
|------------------------|----------|
| Categoría              | Seguridad |
| Enunciado medible      | Todas las contraseñas de usuarios se almacenan como hashes bcrypt con cost 10 y sal automática; longitud mínima de contraseña 8 caracteres. El tiempo de hash por operación debe estar entre 100 y 500 ms en la máquina de referencia de desarrollo. |
| Alcance                | Servicio de autenticación (registro, cambio de contraseña, login) |
| Método de verificación | Prueba unitaria que verifica: 1) que el algoritmo usado es bcrypt con cost 10; 2) que `matches()` valida correctamente; 3) que el tiempo de hash está dentro del rango objetivo. Revisión rápida de logs para confirmar que no se imprime la contraseña en claro. |
| Evidencia esperada     | Reporte de CI con tests en verde y captura de tiempos de hash; búsqueda en logs sin ocurrencias de contraseñas en texto plano. |
| Prioridad              | Must |
| Propietario            | Equipo Auth |
| Criterios de aceptación| Se considera cumplido si: a) no existe almacenamiento reversible ni texto plano; b) el cost configurado es 10; c) los tests de verificación y tiempo pasan; d) el login valida correctamente con `matches()`. |

### RNF-SEG-02 — Políticas de credenciales y antifuerza bruta
| Campo                  | Contenido |
|------------------------|----------|
| Enunciado medible      | Contraseñas ≥ 12 caracteres; bloqueos progresivos tras 5 intentos fallidos por cuenta/IP; MFA obligatorio para roles admin/gestor. |
| Alcance                | Portales consumidor y backoffice |
| Verificación           | Tests E2E de login/lockout + revisión de políticas MFA en backoffice |
| Evidencia              | Reporte CI y dashboard de intentos fallidos por minuto |
| Prioridad              | Must |
| Propietario            | Seguridad/AppSec |
| Criterios              | Lockout se activa y expira según política; MFA requerido para admin/gestor. |

### RNF-ESC-01 — Capacidad base por servicio
| Campo                  | Contenido |
|------------------------|----------|
| Categoría              | Escalabilidad / Rendimiento |
| Enunciado medible      | Con 2 réplicas por servicio, cada endpoint principal mantiene p95 ≤ 300 ms a 50 rps totales (distribuidos) durante 3 minutos, con tasa de error < 1%. |
| Alcance                | Gateway Service + authentication-service, content-service, user-service|
| Método de verificación | Prueba de carga (k6) con tráfico a los endpoints de cada servicio; dashboard de latencias por endpoint |
| Evidencia esperada     | Reporte con percentiles y error < 1% |
| Prioridad              | Must |
| Criterios de aceptación| Todos los servicios cumplen el umbral simultáneamente en la misma corrida de prueba. |

### RNF-ESC-02 — Autoescalado horizontal por CPU (HPA)
| Campo                  | Contenido |
|------------------------|----------|
| Categoría              | Escalabilidad |
| Enunciado medible      | Cada servicio escala 2→5 réplicas si CPU > 60% por 2 min y vuelve a 2 si CPU < 30% por 5 min, sin oscilaciones sostenidas. |
| Alcance                | auth-svc, catalog-svc, content-svc, profile-svc |
| Método de verificación | `kubectl describe hpa`, eventos de escala y métricas de CPU; conteo de réplicas en tiempo |
| Evidencia esperada     | Eventos “Scaled up/down” y estabilización a un nivel consistente |
| Prioridad              | Must |
| Criterios de aceptación| Escala dentro de las ventanas indicadas y se mantiene estable tras la carga. |

### RNF-DISP-01 — Uptime mensual
| Campo                  | Contenido |
|------------------------|----------|
| Categoría              | Disponibilidad |
| Enunciado medible      | La API pública (gateway) y los 4 microservicios mantienen ≥ 99.5% de disponibilidad mensual (≤ 3h 39m de caída/mes). Un request 5xx o timeout del health/business-check cuenta como indisponibilidad. |
| Alcance                | Gateway-Service, authentication-service, content-service, User-service |
| Método de verificación | Synthetics cada 30 s a `/health/ready` y a 1 endpoint de negocio por servicio; cálculo de uptime por ventana mensual. |
| Evidencia esperada     | Dashboard con uptime por servicio y reporte mensual exportable. |
| Prioridad              | Must |
| Criterios de aceptación| Uptime mensual registrado ≥ 99.5% en gateway y en cada servicio. |

### RNF-DISP-02 — Réplicas y reparto entre nodos
| Campo                  | Contenido |
|------------------------|----------|
| Categoría              | Disponibilidad / Resiliencia |
| Enunciado medible      | Cada servicio corre con **≥ 2 réplicas** y se distribuye en **nodos distintos** (anti-afinidad o `topologySpreadConstraints`) para evitar punto único de falla. |
| Alcance                | Los 4 microservicios |
| Método de verificación | `kubectl get pods -o wide` + inspección de anti-afinidad/spread; simulación de caída de un nodo. |
| Evidencia esperada     | Réplicas en nodos diferentes; servicio sigue atendiendo si un nodo cae. |
| Prioridad              | Must |
| Criterios de aceptación| Ante caída de un nodo, el servicio permanece disponible (no 5xx generalizados). |

### RNF-UX-01 — Accesibilidad mínima (teclado y contraste)

| Campo                  | Contenido |
|------------------------|----------|
| Categoría              | Usabilidad / Accesibilidad |
| Enunciado medible      | La home y la vista de detalle obtienen ≥ 90 de puntaje de Accesibility en Lighthouse; todos los elementos interactivos son navegables con teclado (Tab/Shift+Tab) y muestran foco visible; imágenes clave tienen `alt`. |
| Alcance                | Frontend web (home, detalle de contenido) |
| Método de verificación | Ejecución de Lighthouse (modo Desktop) y prueba manual con teclado (Tab/Shift+Tab, Enter/Espacio). |
| Evidencia esperada     | Captura o reporte Lighthouse ≥ 90 y video/gif corto o nota de verificación de navegación por teclado. |
| Prioridad              | Should |
| Criterios de aceptación| Puntaje ≥ 90 en ambas vistas; Tab recorre todos los controles en orden lógico con foco visible; no hay elementos “trampa” sin foco ni atajos rotos. |

### RNF-PERF-02 — Rendimiento de la Home (cliente)

| Campo                  | Contenido |
|------------------------|----------|
| Categoría              | Rendimiento (Web) |
| Enunciado medible      | En la Home del cliente se cumple: **LCP ≤ 2.5 s**, **INP ≤ 200 ms** y **CLS ≤ 0.10** (medición móvil con Lighthouse, configuración por defecto). El **transfer size** total de JS en la Home es **≤ 200 KB** y los recursos estáticos se sirven comprimidos (`gzip/br`). |
| Alcance                | Frontend web ( “/home”) |
| Método de verificación | Ejecutar Lighthouse en modo móvil (DevTools o `lighthouse --view --only-categories=performance`) y registrar LCP/INP/CLS; verificar en Network el tamaño total de JS y el encabezado `Content-Encoding`. |
| Evidencia esperada     | Reporte Lighthouse con métricas dentro de umbral y captura de Network mostrando `Content-Encoding` y tamaño de JS ≤ 200 KB. |
| Prioridad              | Must |
| Criterios de aceptación| Se considera cumplido si LCP/INP/CLS están en umbral y el JS descargado no supera 200 KB con compresión activa. |


## Descripción de Funcionalidades

### Diagrama de Secuencia por Funcionalidad

Registro de Usuario

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf1.png)

Login de Usuario 

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf2.png)

Acceso de cuenta gratuita

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf3.png)

Actualización a suscripción premium

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf4.png)

Edición de datos de cuetna

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf5.png)

Gestión de perfiles de hogar

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf6.png)

Administración de Usuarios

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf7.png)


Gestión de Descuentos y Promociones

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf8.png)

Seguimiento y gestión de reportes de usuarios

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf9.png)

Gestión de plan por contenido y categorías

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf10.png)

Carga masiva de contenido

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf11.png)


Login diferenciado para gestor y administrador

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf12.png)

Visualización de catálogo por secciones con carruseles

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf13.png)


Navegación por categorías

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf14.png)

Visualización de detalle de contenido

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf15.png)


Recomendación destacada en portada 

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf16.png)

Favoritos del usuario

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf17.png)

Lista "Ver mas tarde"

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf18.png)


Cierre de sesión (Logout)

![View](/Documentacion/Diagramas/diagramas-secuencia/diagrama-secuencia-rf19.png)



## Contratos de Microservicios

### Definición de API para cada Microservicio

## Diagrama de Alto Nivel del Funcionamiento del Sistema

## Casos de Uso

### Diagrama de Alto Nivel del Sistema

Diagrama general del sistema

![View](/Documentacion/Diagramas/casos-de-uso/diagrama-general.png)


### Diagramas Detallados por Funcionalidad

Registro de Usuario

![View](/Documentacion/Diagramas/casos-de-uso/RF1.png)

Login de Usuario

![View](/Documentacion/Diagramas/casos-de-uso/RF2.png)

Acceso de cuenta gratuita

![View](/Documentacion/Diagramas/casos-de-uso/RF3.png)

Actualización a suscripción premium

![View](/Documentacion/Diagramas/casos-de-uso/RF4.png)

Edición de datos de cuenta

![View](/Documentacion/Diagramas/casos-de-uso/RF5.png)

Gestión de perfiles de hogar  

![View](/Documentacion/Diagramas/casos-de-uso/RF6.png)

Administración de Usuarios

![View](/Documentacion/Diagramas/casos-de-uso/RF7.png)

Gestión de Descuentos y Promociones  

![View](/Documentacion/Diagramas/casos-de-uso/RF8.png)

Seguimiento y gestión de reportes de usuarios  

![View](/Documentacion/Diagramas/casos-de-uso/RF9.png)

Gestión de plan por contenido y categorías  

![View](/Documentacion/Diagramas/casos-de-uso/RF10.png)

Carga masiva de contenido  

![View](/Documentacion/Diagramas/casos-de-uso/RF11.png)

Login diferenciado para gestor y administrador  

![View](/Documentacion/Diagramas/casos-de-uso/RF12.png)

Visualización de catálogo por secciones con carruseles  

![View](/Documentacion/Diagramas/casos-de-uso/RF13.png)

Navegación por categorías  

![View](/Documentacion/Diagramas/casos-de-uso/RF14.png)

Visualización de detalle de contenido  

![View](/Documentacion/Diagramas/casos-de-uso/RF15.png)

Recomendación destacada en portada  

![View](/Documentacion/Diagramas/casos-de-uso/RF16.png)

Favoritos del usuario  

![View](/Documentacion/Diagramas/casos-de-uso/RF17.png)

Lista "Ver más tarde"  

![View](/Documentacion/Diagramas/casos-de-uso/RF18.png)

Cierre de sesión (Logout)  

![View](/Documentacion/Diagramas/casos-de-uso/RF19.png)


## Diseño de las Bases de Datos

### Modelos Entidad‑Relación (ER)

### Esquemas de Bases de Datos

## Diagrama de Arquitectura

![Diagrama de arquitectura](./Diagramas/Diagrama_Arquitectura.png)


## Metodología Ágil Utilizada

### Explicación de la Metodología Ágil Aplicada (Scrum, Kanban, etc.)

### Planificación (Backlog)

### División de Tareas (Sprints)

### Notas de Retroalimentación de Fin de Sprint

### Pruebas
