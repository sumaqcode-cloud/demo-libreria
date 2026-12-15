window.siteConfig = {
    businessName: 'LIBRERÍA EL LECTOR',
    tagline: 'Historias que inspiran tu mundo.',
    siteUrl: 'https://libreria-ellector.pe',

    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',

    email: 'contacto@ellector.pe',
    address: 'Calle Mercaderes 210, Arequipa',
    city: 'Arequipa, Perú',

    mapEmbedUrl: 'https://maps.google.com/maps?q=Calle%20Mercaderes%20210%2C%20Arequipa%2C%20Per%C3%BA&t=&z=16&ie=UTF8&iwloc=&output=embed',

    schedule: [
        ['Lunes - Sábado', '9:00 a.m. - 8:30 p.m.'],
        ['Domingos', '10:00 a.m. - 2:00 p.m.']
    ],

    scheduleSummary: 'Lun - Sáb: 9:00 a.m. - 8:30 p.m.',

    social: {
        facebook: 'https://facebook.com/libreriaellector',
        instagram: 'https://instagram.com/libreriaellector',
        tiktok: ''
    },

    aboutText: 'Librería El Lector es un rincón diseñado para amantes de la lectura, estudiantes y curiosos. Ofrecemos literatura, textos escolares, útiles de oficina y artículos de papelería fina con atención cercana.',

    footerText: 'Fomentando la lectura y la creatividad en cada hogar.',

    categories: [
        { id: 'literatura', name: 'Literatura & Novelas', image: 'assets/images/categories/literatura.jpg' },
        { id: 'escolar', name: 'Útiles Escolares', image: 'assets/images/categories/escolar.jpg' },
        { id: 'oficina', name: 'Papelería & Oficina', image: 'assets/images/categories/oficina.webp' },
        { id: 'infantil', name: 'Libros Infantiles', image: 'assets/images/categories/infantil.webp' }
    ],

    products: [
        {
            name: 'Cien Años de Soledad - G. García Márquez',
            category: 'literatura',
            description: 'Edición especial de colección. Tapa dura.',
            price: '45.00',
            cover: { title: 'Cien años de soledad', author: 'Gabriel García Márquez', bg: '#1f4a3a', fg: '#e9cf8a', motif: 'sol' },
            featured: true
        },
        {
            name: 'Los Ríos Profundos - José María Arguedas',
            category: 'literatura',
            description: 'Novela emblemática de la literatura peruana. Edición de bolsillo.',
            price: '38.00',
            cover: { title: 'Los ríos profundos', author: 'José María Arguedas', bg: '#9a3b26', fg: '#f6e6cf', motif: 'rio' },
            featured: true
        },
        {
            name: 'La Ciudad y los Perros - Mario Vargas Llosa',
            category: 'literatura',
            description: 'Obra fundamental de Vargas Llosa. Tapa blanda.',
            price: '46.00',
            cover: { title: 'La ciudad y los perros', author: 'Mario Vargas Llosa', bg: '#1d2a44', fg: '#e8e2d4', motif: 'linea' },
            featured: true
        },
        {
            name: 'Sapiens: De Animales a Dioses - Y. N. Harari',
            category: 'literatura',
            description: 'Best seller sobre la historia de la humanidad. Tapa dura.',
            price: '52.00',
            cover: { title: 'Sapiens', author: 'Yuval Noah Harari', sub: 'De animales a dioses', bg: '#efe6d2', fg: '#2b2420', motif: 'mano' },
            featured: false
        },
        {
            name: 'Pack Cuadernos Universitarios x4',
            category: 'escolar',
            description: 'Cuadernos de 100 hojas a cuadros con espiral doble.',
            price: '16.00',
            image: 'assets/images/products/cuadernos.webp',
            featured: true
        },
        {
            name: 'El Principito - Edición Ilustrada',
            category: 'infantil',
            description: 'Clásico inolvidable con hermosas ilustraciones en acuarela.',
            price: '24.00',
            cover: { title: 'El principito', author: 'Antoine de Saint-Exupéry', sub: 'Edición ilustrada', bg: '#2b5d8a', fg: '#ffe08a', motif: 'estrella' },
            featured: true
        },
        {
            name: 'Set de Estilógrafos y Plumones x24',
            category: 'oficina',
            description: 'Plumones punta fina ideales para lettering y dibujo.',
            price: '26.00',
            image: 'assets/images/products/plumones.jpg',
            featured: false
        },
        {
            name: 'Organizador de Escritorio de Madera',
            category: 'oficina',
            description: 'Diseño elegante y funcional para ordenar tu espacio.',
            price: '32.00',
            image: 'assets/images/products/organizador.jpg',
            featured: false
        }
    ],

    promotions: [
        {
            title: 'Combo Regreso a Clases',
            description: 'Mochila + útiles básicos con 15% de descuento.',
            image: 'assets/images/gallery/promo-escolar.webp',
            validUntil: 'Hasta agotar stock'
        }
    ],

    messages: {
        general: 'Hola, deseo consultar por un libro o útil.',
        order: 'Hola, deseo realizar un pedido.',
        product: 'Hola, deseo consultar por el producto/libro: ',
        promotion: 'Hola, deseo consultar por la promoción: '
    }
};