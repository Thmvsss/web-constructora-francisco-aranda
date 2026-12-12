# Sitio Web — Constructora Francisco Aranda E.I.R.L.

Sitio web corporativo y portafolio de obras civiles desarrollado desde cero para promocionar los servicios, proyectos destacados y canales de cotización de **Constructora Francisco Aranda E.I.R.L.** (Santiago, Chile).

## Contexto y desarrollo

- **Modalidad:** Desarrollo web freelance de principio a fin (levantamiento de requerimientos, estructura, maquetación, integración multimedia y despliegue).
- **Tiempo de desarrollo:** 2 semanas.
- **Despliegue:** Carga de archivos, recursos multimedia y puesta en marcha mediante **cPanel**.

## Secciones y funcionalidades

- **Navegación y Hero:** Barra de navegación fija con acceso rápido a secciones y botón de cotización, acompañada de portada principal.
- **Quiénes Somos:** Reseña de la empresa (activa desde 2016), experiencia en instituciones educativas, carrusel interactivo de fotografías (`#somosCarousel`) y bloque de métricas clave.
- **Servicios y Electricidad:** Presentación de obras civiles, construcción general, ampliaciones/remodelaciones e instalaciones eléctricas bajo normativa SEC.
- **Portafolio de Proyectos:** Tarjetas de proyectos destacados enlazadas a vistas de detalle individuales (`proyecto-ampliacion-janequeo.html`, `proyecto-oficinas-hamilton.html`, `proyecto-banos-british.html`, `proyecto-accesos-british.html`).
- **Cotización y FAQ:** Contacto directo (WhatsApp, correo y redes), formulario de cotización integrado con **Formspree** y sección de preguntas frecuentes desplegables.

## Tecnologías utilizadas

- **HTML5:** Estructura semántica de la landing y páginas secundarias de proyectos.
- **CSS3:** Estilos personalizados (`css/style.css`), diseño responsive, grillas y componentes visuales.
- **JavaScript (`js/script.js`):** Interactividad del carrusel de imágenes y acordeón de preguntas frecuentes.
- **Recursos y librerías:** Google Fonts (`Montserrat`), Font Awesome y galería fotográfica (`img/`).
- **Hosting / Despliegue:** cPanel.

## Estructura del proyecto

```text
├── index.html
├── proyecto-ampliacion-janequeo.html
├── proyecto-oficinas-hamilton.html
├── proyecto-banos-british.html
├── proyecto-accesos-british.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
└── README.md