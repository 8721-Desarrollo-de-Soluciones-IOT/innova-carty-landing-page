# Innova Carty · Landing Page

Sitio estático de Innova Carty (HTML5, CSS3 y JavaScript sin frameworks), basado en los mock-ups del capítulo 5 del informe y en la guía de estilo 5.1.1 (Material Design 3).

## Estructura

| Ruta | Contenido |
| :--- | :--- |
| `index.html` | Página principal: hero, métricas, cómo funciona, beneficios por segmento, producto, app, formulario de demo + FAQ, equipo. |
| `terms.html`, `privacy.html` | Páginas legales (SEO 5.2.3-C). |
| `assets/css/styles.css` | Tokens de diseño y estilos responsive (desktop 1440 px, tablet, mobile 390 px). |
| `assets/js/config.js` | URL de la Web App, del video del producto, repositorio de la app móvil cuyo último release trae el APK (`appRepo`, se descarga directo) y página de releases de respaldo, del endpoint del formulario de demo, del correo de contacto y de las redes sociales. |
| `assets/js/i18n.js` | Textos en inglés; el español está en el HTML. |
| `assets/js/main.js` | Cambio de idioma, menú móvil, pestañas de beneficios, enlaces de descarga de la app, validación y envío del formulario de demo. |
| `assets/fonts/` | Inter, Roboto y Material Symbols incluidas en el repo. |

## Ejecutar en local

```bash
npx serve .
```

## Formulario de demo (US02)

Si `demoFormEndpoint` tiene una URL, el formulario muestra el mensaje de éxito al instante y envía la solicitud por `POST` en segundo plano. Si el envío falla, la solicitud queda guardada en el navegador y se reenvía en la siguiente visita. Si `demoFormEndpoint` está vacío, abre el correo del visitante con la solicitud dirigida a `contactEmail`, de modo que ninguna solicitud se pierde.

El endpoint actual es [FormSubmit](https://formsubmit.co), que reenvía cada solicitud por correo al equipo. La primera solicitud envía un correo de activación a esa dirección, y FormSubmit no reenvía nada hasta que se active.

## Despliegue

Vercel, como sitio estático sin build (Framework preset: Other, Output directory: `.`).
