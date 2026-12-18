// ============================================================
//  CONFIGURATION DU SITE : nom, produits, images, vidéos
// ============================================================
window.SITE = {
  brand: "Lumi Hair",               // <-- remplacez par le nom de votre marque
  tagline: "Huiles, beurres et soins à base de plantes pour des cheveux nourris, brillants et forts.",
  whatsapp: "2250506407567",
  whatsappDisplay: "05 06 40 75 67",
  address: "Koumassi, Abidjan",
  mapsQuery: "Koumassi Abidjan Côte d'Ivoire",

  ranges: [
    { id: "huiles",  name: "Huiles",              desc: "Huiles de soin infusées aux plantes pour le cuir chevelu et les longueurs.", hue: 35 },
    { id: "beurres", name: "Beurres & crèmes",    desc: "Textures riches pour hydrater, définir et protéger.", hue: 20 },
    { id: "soins",   name: "Shampoings & soins",  desc: "Le rituel complet : laver, démêler, hydrater.", hue: 12 },
    { id: "naturel", name: "Plantes & poudres",   desc: "Les ingrédients de base de nos préparations.", hue: 90 }
  ],

  products: [
    { id: 1, range: "huiles",  name: "Huile de croissance",          image: "images/soin-pousse.jpg",         note: "Un soin au compte-gouttes à masser sur le cuir chevelu et les racines." },
    { id: 2, range: "huiles",  name: "Huile ayurvédique",            image: "images/huiles-ayurvediques.jpg", note: "Huile infusée aux plantes, pour nourrir les longueurs et les pointes." },
    { id: 3, range: "huiles",  name: "Huile infusée au romarin",     image: "images/huile-herbes.jpg",        note: "Préparée à la main avec des herbes séchées, en flacon avec bouchon applicateur." },
    { id: 4, range: "beurres", name: "Beurre capillaire",            image: "images/gamme-beurre.jpg",        note: "Beurre riche pour sceller l'hydratation et adoucir les boucles." },
    { id: 5, range: "soins",   name: "Coffret soin des boucles",     image: "images/coffret-soins.jpg",       note: "Shampoing, après-shampoing, crème et huile réunis pour un rituel complet." },
    { id: 6, range: "naturel", name: "Plantes et poudres",           image: "images/plantes-poudres.jpg",     note: "Romarin, fenugrec, hibiscus, clous de girofle et autres plantes de nos recettes." }
  ],

  videos: [
    { title: "Dans notre atelier", src: "videos/fabrication.mp4", poster: "images/video-fabrication.jpg" }
  ],

  atelier: [
    { image: "images/atelier-flacons.jpg",  title: "Mise en flacons" },
    { image: "images/atelier-melange.jpg",  title: "Le mélange" },
    { image: "images/atelier-romarin.jpg",  title: "Infusion au romarin" },
    { image: "images/plantes-poudres.jpg",  title: "Nos plantes" }
  ]
};
