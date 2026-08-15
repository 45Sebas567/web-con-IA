// ==========================================================================
// DATOS ESTÁTICOS PARA EL PORTAL PERÚ ANALIZA
// ==========================================================================

// 1. DATOS DE ARTÍCULOS
const articlesData = [
    {
        id: 1,
        category: 'medio-ambiente',
        categoryName: 'Medio Ambiente',
        title: 'Transición energética y minería en el Perú',
        excerpt: 'Un examen sobre los desafíos socioambientales de la extracción de minerales clave para la transición global.',
        author: 'Dra. María Elena Rostworowski',
        date: '12 Ago 2026',
        readTime: '8 min de lectura',
        image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Vista de una zona minera en la sierra del Perú'
    },
    {
        id: 2,
        category: 'medio-ambiente',
        categoryName: 'Medio Ambiente',
        title: 'Deforestación en la Amazonía peruana',
        excerpt: 'Análisis del impacto del cambio de uso de suelo y las actividades no reguladas en Madre de Dios y Ucayali.',
        author: 'Ing. Carlos Zambrano',
        date: '05 Ago 2026',
        readTime: '6 min de lectura',
        image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Densa vegetación en la selva amazónica del Perú'
    },
    {
        id: 3,
        category: 'politica',
        categoryName: 'Política',
        title: 'Participación ciudadana y fortalecimiento democrático',
        excerpt: 'Evaluación de las dinámicas de representación política regional e iniciativas comunitarias en el sur andino.',
        author: 'Lic. Gonzalo Benavente',
        date: '28 Jul 2026',
        readTime: '10 min de lectura',
        image: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Reunión comunitaria en una plaza pública en Cusco'
    },
    {
        id: 4,
        category: 'medio-ambiente',
        categoryName: 'Medio Ambiente',
        title: 'Gestión del agua frente al cambio climático',
        excerpt: 'La situación crítica de las cabeceras de cuenca en los Andes y las respuestas institucionales locales.',
        author: 'Dra. Patricia Paredes',
        date: '18 Jul 2026',
        readTime: '7 min de lectura',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Laguna glaciar en la Cordillera Blanca'
    },
    {
        id: 5,
        category: 'sociedad',
        categoryName: 'Sociedad',
        title: 'Desarrollo sostenible en comunidades rurales',
        excerpt: 'Experiencias de economía circular y revalorización de saberes ancestrales en la agricultura familiar.',
        author: 'Mg. Roberto Quispe',
        date: '10 Jul 2026',
        readTime: '5 min de lectura',
        image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Campos agrícolas en terrazas en el Valle Sagrado'
    },
    {
        id: 6,
        category: 'economia',
        categoryName: 'Economía',
        title: 'Retos de la política ambiental y la inversión',
        excerpt: 'Cómo equilibrar los estándares de protección ecológica con la competitividad económica nacional.',
        author: 'Dr. Alejandro Thorne',
        date: '02 Jul 2026',
        readTime: '9 min de lectura',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Edificios del centro financiero de Lima'
    }
];

// 2. DATOS DE PODCASTS
const podcastsData = [
    {
        id: 1,
        episode: 'Episodio 12',
        title: 'La gobernanza del agua en la costa peruana',
        description: 'Conversamos con la investigadora Sofía Castro sobre la escasez hídrica, la agroexportación y el derecho al agua en valles costeros.',
        duration: '38 min',
        date: '10 de Agosto, 2026',
        image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=400&q=80',
        imageAlt: 'Micrófono de estudio de grabación de podcast'
    },
    {
        id: 2,
        episode: 'Episodio 11',
        title: 'Institucionalidad y partidos políticos en transición',
        description: 'Un análisis comparativo sobre la estabilidad electoral y los retos de la gobernabilidad democrática regional.',
        duration: '45 min',
        date: '25 de Julio, 2026',
        image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=400&q=80',
        imageAlt: 'Mesa de diálogo con micrófonos'
    },
    {
        id: 3,
        episode: 'Episodio 10',
        title: 'Bosques tropicales y conservación comunitaria',
        description: 'Diálogo con líderes amazónicos sobre la titulación de territorios y la vigilancia socioambiental nativa.',
        duration: '42 min',
        date: '12 de Julio, 2026',
        image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=400&q=80',
        imageAlt: 'Densa selva tropical desde las alturas'
    }
];

// 3. DATOS DE GALERÍA MULTIMEDIA
const galleryData = [
    {
        id: 1,
        title: 'Valles Interandinos de Ayacucho',
        category: 'Paisajes',
        image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
        alt: 'Paisaje montañoso de la sierra peruana bajo un cielo despejado'
    },
    {
        id: 2,
        title: 'Reserva Nacional Pacaya Samiria',
        category: 'Amazonía',
        image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80',
        alt: 'Rio sinuoso rodeado de frondosa vegetación amazónica'
    },
    {
        id: 3,
        title: 'Prácticas Agrícolas Tradicionales',
        category: 'Comunidades',
        image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',
        alt: 'Campos de cultivo en laderas andinas'
    },
    {
        id: 4,
        title: 'Monitoreo Hídrico en Glaciares',
        category: 'Investigación',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        alt: 'Montaña nevada y laguna glaciar de alta montaña'
    },
    {
        id: 5,
        title: 'Lomas de Lachay en Estación Húmeda',
        category: 'Medio Ambiente',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        alt: 'Ecosistema de lomas costeras verdes en Perú'
    },
    {
        id: 6,
        title: 'Arquitectura e Historia en Arequipa',
        category: 'Ciudades',
        image: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=800&q=80',
        alt: 'Vista urbana histórica con volcán Misti al fondo'
    }
];