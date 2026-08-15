# Perú Analiza — Portal Web Institucional

Prototipo frontend de un portal institucional para **Perú Analiza**, una organización sin fines de lucro ficticia dedicada al análisis riguroso de temas políticos, sociales y ambientales del Perú.

El sitio está diseñado con una estética editorial moderna e inspirada en centros de investigación y revistas académicas, orientado a estudiantes universitarios, docentes, investigadores y ciudadanía en general.

---

## 🚀 Características Principales

* **Diseño Editorial & Responsivo:** Mobile-first, adaptado para pantallas desde 320px hasta monitores ultra anchos.
* **Navegación Dinámica:** Menú hamburguesa accesible en móviles y barra superior pegajosa (*sticky*) en escritorio.
* **Filtrado de Contenidos:** Sistema de filtros interactivo mediante JavaScript Vanilla para organizar publicaciones por categoría (*Política, Medio Ambiente, Sociedad, Economía*).
* **Simulador de Podcast:** Interfaz interactiva para reproducir/pausar episodios ficticios con cambio de estado visual.
* **Galería Multimedia & Lightbox:** Visualizador modal de imágenes para explorar registros fotográficos del país, navegable mediante teclado (tecla `Escape`).
* **Suscripción a Newsletter:** Validación de formularios de correo en tiempo real en el frontend.
* **Accesibilidad Web (WCAG 2.1 AA):** HTML5 semántico, uso de atributos `aria-*`, soporte para `prefers-reduced-motion` e indicadores `:focus-visible` para navegación por teclado.
* **Optimización SEO:** Implementación de etiquetas meta Open Graph, estructura jerárquica de encabezados (`h1`-`h3`) y atributos `alt` descriptivos en todas las imágenes.

---

## 🛠️ Tecnologías Utilizadas

* **HTML5** Semántico.
* **Tailwind CSS** (vía CDN con configuración personalizada de colores y fuentes).
* **JavaScript Vanilla** (ES6+ sin dependencias ni librerías externas).
* **Google Fonts** (`Merriweather` para encabezados y `Source Sans 3` para cuerpo de texto).

---

## 📂 Estructura del Proyecto

```text
peru-analiza/
│
├── index.html              # Estructura principal y maquetación HTML5
├── .gitignore              # Archivos excluidos del control de versiones
├── README.md               # Documentación del proyecto
│
└── assets/                 # Recursos del proyecto
    ├── css/
    │   └── styles.css      # Reglas CSS personalizadas y ajustes de accesibilidad
    │
    └── js/
        ├── data.js         # Objetos de datos estáticos (artículos, podcasts, galería)
        └── main.js         # Lógica JavaScript (menú, filtros, lightbox, reproductor)