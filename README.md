
# TaskFlow — Entrega Final

Aplicación multiplataforma de gestión de tareas desarrollada
para el curso de React Native de CoderHouse.

**Autor:** Erland Ruiz Rivera

**Versión:** 1.0.0

## Enlaces del proyecto

- [Aplicación Web - Vercel](https://taskflow-mu-pink-96.vercel.app)
- [Repositorio GitHub](https://github.com/erlandruiz/taskflow/tree/feature/final-delivery)
- [Publicación en Expo - EAS Update](https://expo.dev/accounts/erlandruiz/projects/taskflow/updates/c91dbddd-f7c5-4362-b644-81d1195b81c3)

## Objetivo

Desarrollar una aplicación multiplataforma que permita
administrar tareas personales mediante autenticación,
almacenamiento en la nube, estado global y navegación
entre pantallas.

## Plataformas

- Android.
- iOS.
- Web.

## Tecnologías utilizadas

- React Native
- React Native Web
- Expo SDK 58
- TypeScript
- Redux Toolkit
- React Redux
- Firebase Authentication
- Cloud Firestore
- React Navigation
- Native Stack Navigator
- Bottom Tab Navigator
- Expo Image Picker
- Expo Image Manipulator
- Expo Vector Icons
- AsyncStorage
- EAS Update
- Vercel
- Git y GitHub

## Funcionalidades

### 1. Autenticación

- Registro de nuevos usuarios.
- Inicio y cierre de sesión.
- Persistencia de la sesión.
- Integración con Firebase Authentication.
- Persistencia mediante AsyncStorage en dispositivos móviles.
- Persistencia mediante el navegador en la versión web.
- Confirmación de cierre de sesión multiplataforma.

### 2. Gestión de tareas

- Creación de tareas.
- Validación de formularios.
- Visualización del listado y detalle.
- Clasificación por categorías.
- Filtros de tareas pendientes y completadas.
- Actualización del estado de las tareas.
- Eliminación de tareas.
- Confirmación antes de eliminar una tarea.

### 3. Persistencia con Firestore

Las tareas se almacenan en Cloud Firestore y se
asocian al UID del usuario autenticado.

Cada usuario puede acceder únicamente a sus propias
tareas mediante las reglas de seguridad de Firestore.

La aplicación utiliza dos colecciones principales:

- `tasks`: almacenamiento de tareas.
- `profiles`: almacenamiento del avatar del usuario.

### 4. Estado global

Redux Toolkit centraliza el estado de la aplicación:

- `tasksSlice`: gestión de tareas y filtros.
- `authSlice`: gestión del usuario y su avatar.
- Redux Store: almacenamiento del estado global.

El estado global se sincroniza con Firebase mediante
suscripciones en tiempo real.

### 5. Perfil y avatar

- Visualización del correo del usuario autenticado.
- Selección de imágenes mediante Expo Image Picker.
- Compresión mediante Expo Image Manipulator.
- Recorte cuadrado de la fotografía.
- Redimensionamiento a 150 x 150 píxeles.
- Conversión a formato JPEG y Base64.
- Almacenamiento permanente en Cloud Firestore.
- Recuperación automática del avatar al iniciar sesión.
- Visualización y cambio del avatar.
- Eliminación del avatar personalizado.
- Manejo de cancelación de fotografías.
- Aislamiento del avatar entre usuarios.

La fotografía se almacena en la colección `profiles`
utilizando el UID del usuario como identificador
del documento.

Redux Toolkit mantiene sincronizada la fotografía
durante la sesión.

El avatar puede recuperarse después de cerrar sesión,
reiniciar la aplicación o ingresar desde otro
dispositivo con la misma cuenta.

Esta implementación utiliza imágenes pequeñas y
comprimidas para respetar los límites de Cloud Firestore.

No requiere Firebase Storage ni la activación
del plan Blaze.

### 6. Navegación

- Auth Stack: Login y Registro.
- Bottom Tabs: Tareas y Perfil.
- Tasks Stack: Listado, Formulario y Detalle.

### 7. Custom Hooks

El hook personalizado `useAuthSession` permite:

- Controlar la sesión de Firebase Authentication.
- Sincronizar las tareas de Firestore con Redux.
- Filtrar las tareas mediante el UID del usuario.
- Sincronizar el avatar desde Firestore.
- Recuperar la fotografía del usuario autenticado.
- Limpiar el estado al cambiar de usuario.
- Gestionar las suscripciones de Firebase.
- Cancelar suscripciones al finalizar la sesión.

### 8. Servicios

La lógica de acceso a Firestore se encuentra
separada de los componentes visuales.

#### tasksFirestore.ts

- Creación de tareas.
- Actualización de tareas.
- Eliminación de tareas.
- Sincronización de tareas del usuario.

#### profileFirestore.ts

- Validación del usuario autenticado.
- Compresión de fotografías.
- Validación del tamaño de la imagen.
- Almacenamiento del avatar.
- Sincronización del avatar.
- Eliminación permanente de la fotografía.

### 9. Compatibilidad multiplataforma

La aplicación adapta determinados comportamientos
según la plataforma de ejecución.

- Android e iOS: alertas nativas mediante Alert.alert().
- Web: alertas mediante window.alert().
- Web: confirmaciones mediante window.confirm().

El archivo `appAlert.ts` centraliza las alertas
informativas y las confirmaciones de dos opciones
utilizadas en diferentes pantallas.

La pantalla de perfil también adapta sus alertas
y confirmaciones según la plataforma.

## Arquitectura

```text
TaskFlow
    |
    +-- React Native / Expo
    |       +-- Android
    |       +-- iOS
    |       +-- Web
    |
    +-- React Navigation
    |       +-- Auth Stack
    |       +-- Bottom Tabs
    |       +-- Tasks Stack
    |
    +-- Redux Toolkit
    |       +-- authSlice
    |       +-- tasksSlice
    |
    +-- Custom Hooks
    |       +-- useAuthSession
    |
    +-- Services
    |       +-- tasksFirestore
    |       +-- profileFirestore
    |
    +-- Image Processing
    |       +-- Expo Image Picker
    |       +-- Expo Image Manipulator
    |
    +-- Utilities
    |       +-- appAlert
    |
    +-- Firebase
    |       +-- Authentication
    |       +-- Cloud Firestore
    |               +-- tasks
    |               +-- profiles
    |
    +-- Deployment
            +-- Expo / EAS Update
            +-- Vercel
```

## Estructura del proyecto

```text
taskflow/
├── assets/
├── docs/
│   └── screenshots/
├── src/
│   ├── components/
│   ├── constants/
│   ├── firebase/
│   │   └── config.ts
│   ├── hooks/
│   │   └── useAuthSession.ts
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   │   ├── tasksFirestore.ts
│   │   └── profileFirestore.ts
│   ├── store/
│   └── utils/
│       └── appAlert.ts
├── App.tsx
├── app.json
├── eas.json
├── package.json
└── README.md
```

## Modelo de almacenamiento del avatar

```text
Cloud Firestore
    |
    +-- profiles
            |
            +-- UID del usuario
                    |
                    +-- avatarBase64: string
```

Características de la fotografía:

| Característica | Configuración |
|---|---|
| Resolución | 150 x 150 píxeles |
| Formato | JPEG |
| Codificación | Base64 |
| Compresión | 50% |
| Almacenamiento | Cloud Firestore |
| Identificador | UID del usuario |
| Persistencia | Permanente hasta su eliminación |
| Acceso | Propietario autenticado |

La aplicación valida que el avatar no supere
136000 caracteres Base64 antes de almacenarlo.

Las reglas de Firestore establecen un límite
adicional de 140000 caracteres.

## Seguridad

Se implementaron los siguientes controles:

- Autenticación mediante Firebase Auth.
- Control de acceso mediante UID.
- Reglas de seguridad en Firestore.
- Principio de mínimo privilegio.
- Aislamiento de tareas entre usuarios.
- Aislamiento de fotografías entre usuarios.
- Validación del propietario del avatar.
- Restricción del tamaño de la fotografía.
- Restricción de campos permitidos en profiles.
- Limpieza del avatar en Redux al cerrar sesión.
- Conservación del avatar en Firestore.
- Cancelación de suscripciones al cambiar de usuario.
- Manejo de errores mediante try/catch.
- Confirmación de operaciones sensibles.

Cada usuario autenticado tiene acceso únicamente
a sus propios datos, de acuerdo con las reglas
de seguridad implementadas.

## Pruebas funcionales

Las pruebas se realizaron utilizando un iPhone
con Expo Go y un navegador Chrome.

### Pruebas en dispositivos móviles

| Prueba | Resultado |
|---|---|
| Registro de usuarios | Correcto |
| Inicio de sesión | Correcto |
| Cierre de sesión | Correcto |
| Creación de tareas | Correcto |
| Lectura de tareas | Correcto |
| Actualización de tareas | Correcto |
| Eliminación de tareas | Correcto |
| Persistencia en Firestore | Correcto |
| Aislamiento de usuarios | Correcto |
| Navegación Bottom Tabs | Correcto |
| Navegación Stack | Correcto |
| Selección de avatar | Correcto |
| Cancelación de fotografía | Correcto |
| Eliminación de avatar | Correcto |
| Aislamiento del avatar | Correcto |
| Persistencia permanente del avatar | Correcto |
| Navegación sin Internet | Correcto |
| Recuperación de conexión | Correcto |
| Escritura después de reconexión | Correcto |

### Pruebas en la versión web

| Prueba | Resultado |
|---|---|
| Compilación web | Correcto |
| Publicación en Vercel | Correcto |
| Acceso público en modo incógnito | Correcto |
| Inicio de sesión | Correcto |
| Selección de fotografía | Correcto |
| Persistencia del avatar | Correcto |
| Confirmación de cierre de sesión | Correcto |
| Eliminación de tareas con confirmación | Correcto |

## Evidencias visuales

### Login

<img src="docs/screenshots/tarea07-login.jpeg" width="280" />

### Registro

<img src="docs/screenshots/tarea07-register.jpeg" width="280" />

### Tareas almacenadas en Firestore

<img src="docs/screenshots/tarea07-home-firestore.jpeg" width="280" />

### Formulario de tareas

<img src="docs/screenshots/task-form.jpeg" width="280" />

### Detalle de tarea

<img src="docs/screenshots/task-detail.jpeg" width="280" />

### Tareas completadas

<img src="docs/screenshots/tarea06-completadas.jpeg" width="280" />

### Entrega final - Perfil dinámico

<img src="docs/screenshots/final-profile.jpeg" width="280" />

### Entrega final - Avatar personalizado

<img src="docs/screenshots/final-avatar.jpeg" width="280" />

## Instalación y ejecución local

Clonar el repositorio:

```bash
git clone -b feature/final-delivery https://github.com/erlandruiz/taskflow.git
cd taskflow
```

Instalar las dependencias:

```bash
npm install
```

### Ejecutar en dispositivos móviles

```bash
npx expo start
```

Escanear el código QR mediante Expo Go en un dispositivo
compatible con la versión de Expo utilizada.

### Ejecutar en el navegador

```bash
npx expo start --web
```

### Generar el build de producción web

```bash
npx expo export --platform web
```

Los archivos de producción se generan en la carpeta `dist`.

## Verificación de TypeScript

```bash
npx tsc --noEmit
```

## Publicación

### Expo - EAS Update

- Proyecto: @erlandruiz/taskflow
- Rama EAS: final-delivery
- Runtime version: 1.0.0
- Plataformas: Android e iOS

La publicación inicial fue realizada mediante EAS Update.

La actualización requiere un entorno de ejecución
compatible. El enlace de EAS acredita la publicación
y no constituye por sí solo un instalador.

La actualización de Expo con las últimas mejoras
del avatar y las alertas se encuentra pendiente.

### Vercel - Web

La versión web de TaskFlow se encuentra publicada
en producción mediante Vercel.

- Proyecto: taskflow
- Plataforma: Web
- Tipo de despliegue: Static Site
- Entorno: Production
- Acceso: Público

**URL de producción:**

https://taskflow-mu-pink-96.vercel.app

Comando utilizado para publicar:

```bash
npx vercel deploy dist --prod
```

## Costos de infraestructura

TaskFlow fue desarrollado como un proyecto académico
utilizando servicios gratuitos.

| Servicio | Plan |
|---|---|
| Firebase Authentication | Spark |
| Cloud Firestore | Spark |
| GitHub | Free |
| Expo | Free |
| Vercel | Hobby |
| Redux Toolkit | Open Source |

No se requiere activar Firebase Blaze ni contratar
Firebase Storage para almacenar las fotografías.

El funcionamiento sin costo está sujeto a las
cuotas gratuitas de cada plataforma.

## Mejoras futuras

- Mejorar la gestión de conectividad.
- Implementar pruebas automatizadas.
- Incorporar integración y despliegue continuo.
- Mejorar los indicadores de sincronización.
- Remediar las vulnerabilidades identificadas
  en las dependencias npm.
- Evaluar Firebase Storage para imágenes de
  mayor resolución en una futura versión.

## Conclusión

TaskFlow integra los conocimientos adquiridos durante
el curso de React Native, incluyendo componentes
reutilizables, formularios, navegación, estado global,
autenticación, persistencia en la nube, procesamiento
de imágenes y publicación multiplataforma.

La aplicación implementa controles de seguridad
mediante Firebase Authentication y reglas de Firestore,
permitiendo que cada usuario administre sus propias
tareas y su fotografía de perfil.

La solución fue diseñada utilizando servicios gratuitos,
demostrando la posibilidad de desarrollar una aplicación
funcional para dispositivos móviles y navegadores web.

**Desarrollado por Erland Ruiz Rivera.**
