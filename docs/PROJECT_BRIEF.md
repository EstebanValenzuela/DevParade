# PROJECT_BRIEF — Portafolio de desarrollador

**Estado:** Borrador de planificación  
**Versión:** 1.0  
**Fecha:** 2026-12-18

## 1. Resumen

Crear un sitio web público que presente el perfil profesional de un desarrollador y sus proyectos. El propietario podrá administrar el contenido desde un área privada. Los proyectos se obtendrán automáticamente desde GitHub para evitar tener que recrear manualmente cada proyecto.

## 2. Objetivos

- Presentar información profesional, habilidades y formas de contacto.
- Mostrar proyectos con descripciones y enlaces al repositorio o a una demostración.
- Mantener la lista de proyectos sincronizada automáticamente desde GitHub.
- Permitir que un único administrador controle el contenido del sitio.
- Publicar el sitio en Internet con dominio y HTTPS.

## 3. Usuarios

- **Visitantes:** reclutadores, posibles clientes, colegas y otras personas interesadas en el trabajo del desarrollador.
- **Administrador:** el propietario del portafolio, que administra el perfil y la publicación de proyectos.

## 4. Alcance inicial (MVP)

### Sitio público

- Página de inicio con presentación breve.
- Secciones de perfil, habilidades y proyectos.
- Vista de lista y detalle de proyectos.
- Enlaces de contacto y redes profesionales.
- Diseño adaptable a móvil, tableta y escritorio.

### Administración

- Acceso privado para un solo administrador.
- Edición de la información del perfil y de los enlaces de contacto.
- Revisión y control de visibilidad de los proyectos sincronizados.
- Sin registro público de usuarios.

### Integración con GitHub

- Importación automática de proyectos desde una cuenta o repositorios autorizados.
- Presentación de metadatos y enlaces útiles de cada repositorio.
- La sincronización de proyectos será independiente del inicio de sesión con GitHub; cada integración tendrá sus propios permisos y configuración.

## 5. Decisiones confirmadas

| Tema | Decisión |
|---|---|
| Tipo de sitio | Portafolio público con administración privada |
| Administración | Un solo administrador |
| Autenticación | Correo y contraseña, además de inicio de sesión con GitHub |
| Cuenta de GitHub para iniciar sesión | Una cuenta específica, autorizada previamente en la configuración segura del servidor |
| Registro público | No permitido |
| Origen de proyectos | Sincronización automática desde GitHub |
| Repositorios iniciales | EstebanITLA/BookManager y EstebanValenzuela/VoleyScore |
| Cuentas de origen | Se permiten repositorios seleccionados de cuentas de GitHub distintas |
| Stack | Next.js con React y TypeScript; ASP.NET Core Web API; PostgreSQL; Docker; GitHub Actions |

El acceso con GitHub comprobará el identificador único de la cuenta autorizada. Una autenticación correcta de cualquier otra cuenta no otorgará permisos administrativos.

## 6. Requisitos de calidad

- Seguridad en autenticación, sesiones y operaciones administrativas.
- Buen funcionamiento en distintos tamaños de pantalla y navegación accesible.
- Carga eficiente y metadatos apropiados para buscadores.
- Código mantenible, documentado y con pruebas automatizadas.
- Despliegue reproducible y configuración mediante secretos fuera del código fuente.

## 7. Fuera del alcance inicial

- Registro de visitantes o cuentas de usuario.
- Múltiples administradores o roles.
- Una plataforma para que visitantes suban proyectos.
- Funciones sociales como comentarios, votos o mensajería interna.

## 8. Criterio de éxito

El MVP estará listo cuando el sitio público muestre el perfil, los medios de contacto y los proyectos sincronizados; el administrador pueda iniciar sesión de forma segura y controlar la presentación del contenido; y la aplicación esté desplegada públicamente con HTTPS.

## 9. Decisiones pendientes

- Nombre del proyecto y dominio.
- Nombre, biografía, habilidades, experiencia y enlaces que aparecerán en el perfil.
- Cuenta de GitHub y repositorios incluidos en la sincronización.
- Reglas para incluir repositorios, mapear descripciones, imágenes, tecnologías y visibilidad.
- Proveedor de despliegue y almacenamiento de imágenes.
- Diseño visual y estructura final de navegación.

## 10. Siguiente paso

Revisar este brief y resolver las decisiones pendientes que bloquean el diseño de datos, especialmente qué repositorios se sincronizan y qué información se mostrará en cada tarjeta de proyecto. Después se documentarán los requisitos detallados (SRS), el diseño de interfaz y la arquitectura antes de implementar el proyecto.
