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
        { id: 'literatura', name: 'Literatura & Novelas', image: 'assets/images/categories/literatura.svg' },
        { id: 'escolar', name: 'Útiles Escolares', image: 'assets/images/categories/escolar.svg' },
        { id: 'oficina', name: 'Papelería & Oficina', image: 'assets/images/categories/oficina.svg' },
        { id: 'infantil', name: 'Libros Infantiles', image: 'assets/images/categories/infantil.svg' }
    ],

    products: [
        {
            name: 'Cien Años de Soledad - G. García Márquez',
            category: 'literatura',
            description: 'Edición especial de colección. Tapa dura.',
            price: '45.00',
            image: 'assets/images/products/cien-anos.svg',
            featured: true
        },
        {
            name: 'Los Ríos Profundos - José María Arguedas',
            category: 'literatura',
            description: 'Novela emblemática de la literatura peruana. Edición de bolsillo.',
            price: '38.00',
            image: 'assets/images/products/rios-profundos.svg',
            featured: true
        },
        {
            name: 'La Ciudad y los Perros - Mario Vargas Llosa',
            category: 'literatura',
            description: 'Obra fundamental de Vargas Llosa. Tapa blanda.',
            price: '46.00',
            image: 'assets/images/products/ciudad-perros.svg',
            featured: true
        },
        {
            name: 'Sapiens: De Animales a Dioses - Y. N. Harari',
            category: 'literatura',
            description: 'Best seller sobre la historia de la humanidad. Tapa dura.',
            price: '52.00',
            image: 'assets/images/products/sapiens.svg',
            featured: false
        },
        {
            name: 'Pack Cuadernos Universitarios x4',
            category: 'escolar',
            description: 'Cuadernos de 100 hojas a cuadros con espiral doble.',
            price: '16.00',
            image: 'assets/images/products/cuadernos.svg',
            featured: true
        },
        {
            name: 'El Principito - Edición Ilustrada',
            category: 'infantil',
            description: 'Clásico inolvidable con hermosas ilustraciones en acuarela.',
            price: '24.00',
            image: 'assets/images/products/principito.svg',
            featured: true
        },
        {
            name: 'Set de Estilógrafos y Plumones x24',
            category: 'oficina',
            description: 'Plumones punta fina ideales para lettering y dibujo.',
            price: '26.00',
            image: 'assets/images/products/plumones.svg',
            featured: false
        },
        {
            name: 'Organizador de Escritorio de Madera',
            category: 'oficina',
            description: 'Diseño elegante y funcional para ordenar tu espacio.',
            price: '32.00',
            image: 'assets/images/products/organizador.svg',
            featured: false
        }
    ],

    promotions: [
        {
            title: 'Combo Regreso a Clases',
            description: 'Mochila + útiles básicos con 15% de descuento.',
            image: 'assets/images/gallery/promo-escolar.svg',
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