# Pequeños Pasos - Tienda de Ropa de Bebé 

Proyecto final de desarrollo web frontend. Es una tienda online (e-commerce simulado) orientada a la venta de indumentaria infantil y accesorios de algodón orgánico para bebés.

## Funcionalidades Principales

* **Estructura Semántica & SEO:** Maquetado con etiquetas HTML5 semánticas (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), metaetiquetas de optimización para buscadores y atributos de accesibilidad (`alt`, `aria-label`).
* **Carrusel Interactivo:** Banner principal dinámico construido con HTML, CSS y JavaScript que incluye cambio automático de diapositivas, controles manuales (anterior/siguiente) e indicadores inferiores.
* **Catálogo Dinámico & Gestión de Productos:** Consumo de datos externos mediante `Fetch API` y renderizado dinámico en el DOM, sumado a la posibilidad de incorporar nuevos productos con imágenes con respaldo automático ante errores de carga.
* **Carrito de Compras Completo:** Panel lateral interactivo que permite agregar prendas, modificar cantidades en tiempo real, eliminar productos, vaciar el carrito, calcular el total automáticamente y conservar la compra mediante `localStorage`.
* **Diseño Responsivo:** Adaptado a computadoras, tablets y dispositivos móviles utilizando **Flexbox** (catálogo de productos), **CSS Grid** (sección de reseñas), fuentes de **Google Fonts** (*Nunito*) y **Media Queries**.
* **Contenido Multimedia y Contacto:** Integración de mapa interactivo mediante `<iframe>` para la ubicación del showroom y formulario de contacto multipágina con validación en JavaScript conectada a **Formspree**.

## Tecnologías Utilizadas

* **HTML5**
* **CSS3** (Flexbox, Grid, Variables y Media Queries)
* **JavaScript (ES6+)** (DOM, Fetch API, Eventos y `localStorage`)
* **Formspree** (Procesamiento de formularios)
* **GitHub Pages** (Alojamiento y despliegue)

## Estructura del Proyecto

```text
pequenos-pasos/
├── index.html          # Página principal (Carrusel, Productos, Mapa, Reseñas y Carrito)
├── contacto.html       # Página independiente con formulario de contacto
├── README.md           # Documentación del proyecto
├── css/
│   └── styles.css      # Hoja de estilos principal y reglas responsivas
└── js/
    └── script.js       # Lógica de interactividad, API, carrusel y carrito
```

## Enlaces de Entrega

* **Repositorio:** [Pegar aquí el link de tu repositorio público de GitHub]
* **Sitio Web en Vivo:** [Pegar aquí el link generado por GitHub Pages]
