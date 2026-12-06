
# TaskFlow — Entrega Final

Aplicación móvil de gestión de tareas desarrollada para
el curso de React Native de CoderHouse.

**Autor:** Erland Ruiz Rivera

**Versión:** 1.0.0

## Enlaces del proyecto

- [Repositorio GitHub](https://github.com/erlandruiz/taskflow/tree/feature/final-delivery)
- [Publicación en Expo - EAS Update](https://expo.dev/accounts/erlandruiz/projects/taskflow/updates/c91dbddd-f7c5-4362-b644-81d1195b81c3)

## Objetivo

Desarrollar una aplicación móvil que permita administrar
tareas personales mediante autenticación, almacenamiento
en la nube, estado global y navegación entre pantallas.

## Tecnologías utilizadas

- React Native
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
- Expo Vector Icons
- AsyncStorage
- EAS Update

## Funcionalidades

### 1. Autenticación

- Registro de nuevos usuarios.
- Inicio y cierre de sesión.
- Persistencia de la sesión.
- Integración con Firebase Authentication.

### 2. Gestión de tareas

- Creación de tareas.
- Validación de formularios.
- Visualización del listado y detalle.
- Clasificación por categorías.
- Filtros de tareas pendientes y completadas.
- Actualización del estado de las tareas.
- Eliminación de tareas.

### 3. Persistencia con Firestore

Las tareas se almacenan en Cloud Firestore y se
asocian al UID del usuario autenticado.

Cada usuario puede acceder únicamente a sus propias
tareas mediante las reglas de seguridad de Firestore.

### 4. Estado global

Redux Toolkit centraliza el estado de la aplicación:

- tasksSlice: gestión de tareas y filtros.
- authSlice: gestión del usuario y su avatar.
- Redux Store: almacenamiento del estado global.

### 5. Perfil y avatar

- Visualización del correo del usuario autenticado.
- Selección de imágenes mediante Expo Image Picker.
- Visualización y cambio del avatar.
- Eliminación del avatar personalizado.
- Manejo de cancelación de fotografías.
- Aislamiento del avatar entre usuarios.

El avatar permanece en Redux durante la sesión.
No se almacena permanentemente en Firebase Storage.

### 6. Navegación

- Auth Stack: Login y Registro.
- Bottom Tabs: Tareas y Perfil.
- Tasks Stack: Listado, Formulario y Detalle.

### 7. Custom Hooks

El hook personalizado useAuthSession permite:

- Controlar la sesión de Firebase Authentication.
- Sincronizar las tareas de Firestore con Redux.
- Filtrar las tareas mediante el UID del usuario.
- Limpiar las tareas al cambiar de usuario.
- Gestionar las suscripciones de Firebase.

## Arquitectura

    TaskFlow
        |
        +-- React Native / Expo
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
        +-- Firebase
                +-- Authentication
                +-- Cloud Firestore

## Estructura del proyecto

    taskflow/
    ├── assets/
    ├── docs/
    │   └── screenshots/
    ├── src/
    │   ├── components/
    │   ├── constants/
    │   ├── firebase/
    │   ├── hooks/
    │   ├── navigation/
    │   ├── screens/
    │   ├── services/
    │   └── store/
    ├── App.tsx
    ├── app.json
    ├── package.json
    └── README.md

## Seguridad

Se implementaron los siguientes controles:

- Autenticación mediante Firebase Auth.
- Control de acceso mediante UID.
- Reglas de seguridad en Firestore.
- Aislamiento de tareas entre usuarios.
- Limpieza del avatar al cerrar sesión.
- Manejo de errores mediante try/catch.

## Pruebas funcionales

Las pruebas se realizaron en un iPhone utilizando Expo Go.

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
| Navegación sin Internet | Correcto |
| Recuperación de conexión | Correcto |
| Escritura después de reconexión | Correcto |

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

Iniciar Expo:

```bash
npx expo start
```

Escanear el código QR mediante Expo Go en un dispositivo
compatible.

## Verificación de TypeScript

```bash
npx tsc --noEmit
```

## Publicación

La aplicación fue publicada mediante EAS Update.

- Proyecto: @erlandruiz/taskflow
- Rama EAS: final-delivery
- Runtime version: 1.0.0
- Plataformas: Android e iOS

La actualización requiere un entorno de ejecución
compatible. El enlace de EAS acredita la publicación
y no constituye por sí solo un instalador.

## Mejoras futuras

- Persistencia permanente del avatar.
- Mejoras en la gestión de conectividad.
- Remediación de vulnerabilidades en dependencias npm.

## Conclusión

TaskFlow integra los conocimientos adquiridos durante
el curso de React Native, incluyendo componentes
reutilizables, formularios, navegación, estado global,
autenticación, persistencia en la nube y publicación
mediante Expo.
- [Aplicación Web - Vercel](https://taskflow-mu-pink-96.vercel.app)
Desarrollado por Erland Ruiz Rivera.
