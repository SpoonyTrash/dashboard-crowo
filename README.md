# Nébula Estética — Dashboard demo

Prototipo de dashboard comercial basado en la referencia visual proporcionada. Hecho con HTML5, CSS3 y JavaScript nativo, sin dependencias ni compilación.

## Ejecutar

Abre `index.html` en un navegador, o inicia un servidor estático:

```bash
python -m http.server 8000
```

Visita http://localhost:8000.

## Funcionalidades

- Indicadores de leads válidos, contactados, citas agendadas, tiempo promedio de primera respuesta y tiempo promedio de agendamiento.
- Embudo de conversión calculado a partir de los indicadores.
- Selector de fechas (7, 30 o 90 días) con datos simulados.
- Diseño de pantalla completa sin marco exterior y menú lateral plegable en escritorio y móvil.
- Sección **Editar datos** para modificar los cinco indicadores de cada período (7, 30 o 90 días). Valida el orden del embudo y guarda las cifras en localStorage. Los tiempos se introducen en segundos y se muestran en horas, minutos y segundos según su duración. Las ediciones de versiones anteriores se conservan.
- Los datos guardados permanecen en el mismo navegador al recargar; no se comparten entre usuarios ni dispositivos.
- Los demás módulos de navegación son representativos y no están implementados.

## Publicar en GitHub Pages

1. Los archivos deben estar en la rama `main`.
2. En GitHub, abre Settings → Pages.
3. En Build and deployment, selecciona Deploy from a branch.
4. Elige `main` y `/(root)`, y guarda.

## Estructura

- `index.html`: contenido y estructura semántica.
- `styles.css`: diseño y adaptación a pantallas.
- `app.js`: filtros, métricas, menú y avisos de módulos.

Los datos iniciales son ficticios y se pueden editar de forma local. No hay autenticación, base de datos compartida ni integración con servicios externos.

## Abrir el editor

El enlace **Editar datos** abre directamente la sección mediante `#editor-content`. Si el navegador conserva archivos antiguos tras actualizar el repositorio, realiza una recarga completa (Ctrl+F5).
