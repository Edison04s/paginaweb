/* ============================================================
   Kiosko ACOMI · Pasaje Artesanal, Chivay — data.js
   Bordados artesanales de la provincia de Caylloma para la
   danza del Wititi: polleras, corpiños, camisas, sombreros
   y monteras bordados a mano.
   ------------------------------------------------------------
   Para agregar un producto: copiá un objeto, cambiá los valores
   y agregá su dibujo en tools/generate-images.mjs.
   Campos:
     id, name, category, price (S/), oldPrice (opcional),
     material, artisan, origin, stock, rating, badge (opcional),
     desc, tags, colors [fondo1, fondo2], image (ruta SVG)
   ============================================================ */
window.PRODUCTS = [
  {
    id: 1, name: "Pollera bordada «Flor del Colca»", category: "Polleras",
    price: 320, oldPrice: 380, material: "Bordado a mano con hilos y lentejuelas",
    artisan: "Bordadoras de Yanque · Caylloma", origin: "Yanque, Valle del Colca",
    stock: 5, rating: 4.9, badge: "Destacada",
    desc: "Pollera amplia y bordada a mano: banda celeste con flores de colores y picaflor andino, bordeada con lentejuela dorada. La pieza estrella de la comparsa de wititi: gira, brilla y enamora.",
    tags: ["pollera", "wititi", "bordada", "flores", "danza", "colca"],
    colors: ["#fdf0e3", "#f6d9bd"], image: "assets/img/products/pollera-bordada-flor-del-colca.svg"
  },
  {
    id: 2, name: "Pollera bordada «Sol del Colca»", category: "Polleras",
    price: 290, material: "Bordado con hilos dorados y lentejuelas",
    artisan: "Bordadoras de Chivay · Caylloma", origin: "Chivay, Valle del Colca",
    stock: 7, rating: 4.8, badge: null,
    desc: "Pollera fucsia con soles andinos bordados en hilos dorados. Amplia, liviana y lista para danzar toda la noche de fiesta.",
    tags: ["pollera", "wititi", "sol", "fucsia", "bordada", "danza"],
    colors: ["#fceef5", "#f5cfe2"], image: "assets/img/products/pollera-bordada-sol-del-colca.svg"
  },
  {
    id: 3, name: "Pollera bordada «Jardín andino»", category: "Polleras",
    price: 310, material: "Bordado a mano con mostacillas",
    artisan: "Bordadoras de Coporaque · Caylloma", origin: "Coporaque, Valle del Colca",
    stock: 4, rating: 4.8, badge: "Hecha a mano",
    desc: "Jardín andino bordado hilo a hilo: flores, picaflores y grecas en tonos turquesa y coral sobre pollera amplia de fiesta.",
    tags: ["pollera", "jardin", "turquesa", "mostacillas", "wititi"],
    colors: ["#e9f4f1", "#c3e0d9"], image: "assets/img/products/pollera-bordada-jardin-andino.svg"
  },
  {
    id: 4, name: "Corpiño bordado con lentejuelas", category: "Corpiños",
    price: 190, material: "Tela bordada con lentejuelas y mostacillas",
    artisan: "Bordadoras de Chivay · Caylloma", origin: "Chivay, Valle del Colca",
    stock: 9, rating: 4.9, badge: null,
    desc: "Corpiño de wititi con la banda bordada clásica: flores concéntricas y picaflor en hilo sobre fondo celeste, con lentejuelas doradas. Brillan al bailar.",
    tags: ["corpino", "corpiño", "lentejuelas", "wititi", "bordado", "traje"],
    colors: ["#fdf3e0", "#f3dcab"], image: "assets/img/products/corpino-bordado-con-lentejuelas.svg"
  },
  {
    id: 5, name: "Corpiño de terciopelo bordado", category: "Corpiños",
    price: 220, oldPrice: 255, material: "Terciopelo bordado con hilos de colores",
    artisan: "Bordadoras de Caylloma", origin: "Caylloma, Valle del Colca",
    stock: 6, rating: 4.8, badge: null,
    desc: "Corpiño de terciopelo granate con bordados florales en hilos de seda. Elegante y abrigador para las fiestas de altura.",
    tags: ["corpino", "terciopelo", "bordado", "flores", "wititi"],
    colors: ["#f8e9e4", "#eec3b0"], image: "assets/img/products/corpino-de-terciopelo-bordado.svg"
  },
  {
    id: 6, name: "Camisa bordada de wititi", category: "Camisas",
    price: 140, material: "Camisa con bordados florales a mano",
    artisan: "Bordadoras de Yanque · Caylloma", origin: "Yanque, Valle del Colca",
    stock: 12, rating: 4.7, badge: null,
    desc: "Camisa de fiesta con la banda bordada celeste en el pecho y flores en las mangas, lista para usar con el corpiño y la pollera de wititi.",
    tags: ["camisa", "bordada", "flores", "wititi", "traje", "fiesta"],
    colors: ["#fdf6e9", "#f6e3bb"], image: "assets/img/products/camisa-bordada-de-wititi.svg"
  },
  {
    id: 7, name: "Camisa de fiesta bordada a mano", category: "Camisas",
    price: 165, material: "Bordado a mano con hilos y mostacillas",
    artisan: "Bordadoras de Chivay · Caylloma", origin: "Chivay, Valle del Colca",
    stock: 8, rating: 4.8, badge: "Nuevo diseño",
    desc: "Camisa de fiesta con bordado completo en pecho, espalda y puños. Cada comparsa encarga la suya con sus colores.",
    tags: ["camisa", "fiesta", "bordada", "mostacillas", "comparsa"],
    colors: ["#eef4fb", "#c9dcf2"], image: "assets/img/products/camisa-de-fiesta-bordada-a-mano.svg"
  },
  {
    id: 8, name: "Sombrero montera de wititi", category: "Sombreros",
    price: 165, material: "Montera bordada con lentejuelas y mostacillas",
    artisan: "Bordadoras de Chivay · Caylloma", origin: "Chivay, Valle del Colca",
    stock: 10, rating: 4.9, badge: "Emblemático",
    desc: "La montera del wititi: sombrero redondo y plano con banda celeste bordada de flores y picaflores, y lentejuela dorada. La corona de la danza del Colca.",
    tags: ["sombrero", "montera", "wititi", "bordado", "lentejuelas"],
    colors: ["#fcefe8", "#f4cdb4"], image: "assets/img/products/sombrero-montera-de-wititi.svg"
  },
  {
    id: 9, name: "Montera bordada con mostacillas", category: "Sombreros",
    price: 185, material: "Bordado con mostacillas de colores",
    artisan: "Bordadoras de Coporaque · Caylloma", origin: "Coporaque, Valle del Colca",
    stock: 7, rating: 4.8, badge: null,
    desc: "Montera clásica colqueña cubierta de mostacillas y flores bordadas. Cada una lleva meses de trabajo paciente.",
    tags: ["montera", "mostacillas", "sombrero", "bordada", "colca"],
    colors: ["#f4eefb", "#d9c9f0"], image: "assets/img/products/montera-bordada-con-mostacillas.svg"
  },
  {
    id: 10, name: "Conjunto completo de wititi", category: "Conjuntos",
    price: 750, oldPrice: 850, material: "Pollera, corpiño, camisa y montera bordados",
    artisan: "Bordadoras de Caylloma (equipo completo)", origin: "Valle del Colca, Caylloma",
    stock: 3, rating: 5.0, badge: "Pack fiesta",
    desc: "El traje completo de la danzante de wititi: pollera bordada, corpiño con lentejuelas, camisa bordada y montera. A medida, con tus colores.",
    tags: ["conjunto", "wititi", "traje completo", "pollera", "corpino", "montera"],
    colors: ["#fdf0e3", "#f3d3a8"], image: "assets/img/products/conjunto-completo-de-wititi.svg"
  },
  {
    id: 11, name: "Manta bordada «lliclla»", category: "Complementos",
    price: 95, material: "Lana bordada a mano",
    artisan: "Bordadoras de Yanque · Caylloma", origin: "Yanque, Valle del Colca",
    stock: 11, rating: 4.7, badge: null,
    desc: "Manta o lliclla bordada para completar el traje o abrigar con estilo andino en cualquier época del año.",
    tags: ["manta", "lliclla", "bordada", "lana", "complemento"],
    colors: ["#fdeede", "#f6cfa4"], image: "assets/img/products/manta-bordada-lliclla.svg"
  },
  {
    id: 12, name: "Faja bordada de cintura", category: "Complementos",
    price: 65, material: "Hilos bordados y flecos",
    artisan: "Bordadoras de Chivay · Caylloma", origin: "Chivay, Valle del Colca",
    stock: 15, rating: 4.6, badge: null,
    desc: "Faja ancha bordada con grecas y flores para ajustar la pollera y darle el toque final al conjunto de wititi.",
    tags: ["faja", "cintura", "bordada", "grecas", "complemento"],
    colors: ["#eaf3ed", "#c2ddca"], image: "assets/img/products/faja-bordada-de-cintura.svg"
  }
];

/* Número de WhatsApp del kiosko para recibir pedidos (cambialo por el real) */
window.WHATSAPP_NUMBER = "51900000000";
