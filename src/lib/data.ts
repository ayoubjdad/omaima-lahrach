export const clinic = {
  doctorName: "Dr. Omaima Lahrach",
  clinicName: "Centre Dentaire & d'esthétique",
  tagline: "Des soins de confiance pour chaque étape de votre sourire",
  phone: "07 68 24 97 25",
  phoneHref: "tel:+212768249725",
  whatsapp: "https://wa.me/212768249725",
  email: "contact@drlahrach.ma",
  address: "244, Bd Brahim Roudani, 5ème étage",
  city: "Casablanca, Maroc",
  hours: [
    { days: "Lundi – Vendredi", time: "09h00 – 19h00" },
    { days: "Samedi", time: "09h00 – 14h00" },
  ],
  mapEmbed:
    "https://maps.google.com/maps?q=244%2C%20brahim%20roudani%20Casablanca&t=m&z=15&output=embed&iwloc=near",
  instagram: "https://www.instagram.com/smile.house.casablanca/",
  reviewScore: "EXCELLENT",
  reviewCount: 91,
};

export const testimonials = [
  {
    name: "Sara B.",
    date: "2025-11-12",
    text: "Le Dr. Omaima Lahrach est exceptionnelle ! Son professionnalisme et son empathie sont rassurants. Elle prend le temps d'écouter et d'expliquer chaque étape. Je me sens entre de bonnes mains.",
  },
  {
    name: "Youssef K.",
    date: "2025-10-31",
    text: "Cabinet moderne, accueil chaleureux et soins très soignés. Le blanchiment a transformé mon sourire. Je recommande vivement.",
  },
  {
    name: "Nadia L.",
    date: "2025-09-18",
    text: "J'avais peur du dentiste depuis des années. Ici, tout est doux, clair et rassurant. Merci pour cette expérience vraiment différente.",
  },
  {
    name: "Amine R.",
    date: "2025-08-05",
    text: "Implant réalisé avec une précision remarquable. Suivi post-opératoire impeccable. Une équipe de confiance à Casablanca.",
  },
];

export const whyUs = [
  {
    title: "Expertise médicale",
    description: "Des soins dentaires de qualité, de la prévention à l'esthétique.",
  },
  {
    title: "Approche personnalisée",
    description: "Chaque traitement est adapté à vos besoins et à votre rythme.",
  },
  {
    title: "Confidentialité",
    description: "Votre confort et votre vie privée sont notre priorité.",
  },
  {
    title: "Accès facile",
    description: "Cabinet équipé, au cœur de Casablanca, avec RDV rapides.",
  },
];

export const stats = [
  { value: 12, suffix: "+", label: "Ans d'expérience" },
  { value: 2500, suffix: "+", label: "Patients accompagnés" },
  { value: 9, suffix: "", label: "Spécialités dentaires" },
  { value: 98, suffix: "%", label: "Patients satisfaits" },
];

export type Service = {
  slug: string;
  name: string;
  fdi: string;
  short: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "traitement-des-caries",
    name: "Traitement des caries",
    fdi: "36",
    short:
      "Détection précoce et soin des caries pour stopper leur évolution et préserver la dent naturelle.",
    description:
      "Une carie non traitée progresse silencieusement jusqu'à atteindre la pulpe dentaire. Le Dr. Lahrach réalise un diagnostic précis — à l'œil et, si nécessaire, par imagerie numérique — avant de nettoyer et d'obturer la dent avec des matériaux composites de teinte naturelle, pour un résultat à la fois solide et esthétique.",
    points: [
      "Diagnostic par imagerie dentaire numérique",
      "Obturations composites de teinte naturelle",
      "Anesthésie moderne pour un soin confortable",
      "Conseils de prévention personnalisés",
    ],
  },
  {
    slug: "detartrage-et-prevention",
    name: "Détartrage et prévention bucco-dentaire",
    fdi: "11–48",
    short:
      "Un contrôle régulier et un détartrage professionnel pour garder gencives et dents en bonne santé.",
    description:
      "La prévention reste le soin le plus efficace. Un détartrage complet élimine le tartre et la plaque accumulés sous la ligne des gencives, réduisant le risque de gingivite et de parodontite, tandis qu'un contrôle annuel permet de repérer tout problème avant qu'il ne s'aggrave.",
    points: [
      "Détartrage et polissage complets",
      "Contrôle des gencives et dépistage précoce",
      "Bilan bucco-dentaire annuel recommandé",
      "Conseils d'hygiène adaptés à chaque patient",
    ],
  },
  {
    slug: "blanchiment-dentaire",
    name: "Blanchiment dentaire",
    fdi: "21",
    short:
      "Un sourire visiblement plus lumineux, en cabinet, avec un protocole sûr pour l'émail.",
    description:
      "Le blanchiment dentaire éclaircit la teinte naturelle des dents grâce à un gel actif appliqué en cabinet sous contrôle du chirurgien-dentiste, en respectant l'intégrité de l'émail et la sensibilité de chaque patient.",
    points: [
      "Protocole réalisé et supervisé en cabinet",
      "Résultat visible dès la première séance",
      "Gel adapté à la sensibilité dentaire",
      "Recommandations pour préserver le résultat",
    ],
  },
  {
    slug: "facettes-dentaires",
    name: "Facettes dentaires",
    fdi: "11",
    short:
      "De fines pellicules en céramique pour corriger la forme, la teinte ou l'alignement du sourire.",
    description:
      "Les facettes dentaires sont de très fines lamelles de céramique collées sur la face visible des dents. Elles permettent de corriger discrètement une teinte, une forme ou un léger désalignement, avec un rendu naturel et durable.",
    points: [
      "Céramique haute résistance, rendu naturel",
      "Préparation minimalement invasive",
      "Simulation du résultat avant traitement",
      "Solution durable pour un sourire harmonieux",
    ],
  },
  {
    slug: "implants-dentaires",
    name: "Implants dentaires",
    fdi: "46",
    short:
      "Remplacer une dent manquante par une racine artificielle en titane, pour une mastication naturelle.",
    description:
      "L'implant dentaire remplace la racine d'une dent perdue par une vis en titane biocompatible, sur laquelle vient se fixer une couronne. C'est la solution la plus proche d'une dent naturelle, tant en fonction qu'en esthétique.",
    points: [
      "Bilan et planification par imagerie 3D",
      "Matériaux biocompatibles certifiés",
      "Couronne définitive de teinte naturelle",
      "Suivi post-opératoire personnalisé",
    ],
  },
  {
    slug: "protheses-dentaires",
    name: "Prothèses dentaires",
    fdi: "16",
    short:
      "Des solutions fixes ou amovibles pour restaurer une dentition complète et fonctionnelle.",
    description:
      "Qu'il s'agisse d'une couronne, d'un bridge ou d'une prothèse amovible, chaque solution est conçue sur-mesure pour restaurer la fonction masticatoire et l'esthétique du sourire, avec un confort adapté à chaque patient.",
    points: [
      "Prothèses fixes : couronnes et bridges",
      "Prothèses amovibles partielles ou complètes",
      "Empreintes numériques haute précision",
      "Ajustements pour un confort optimal",
    ],
  },
  {
    slug: "orthodontie",
    name: "Orthodontie",
    fdi: "13–23",
    short:
      "Corriger l'alignement des dents et des mâchoires avec des appareils adaptés à chaque âge.",
    description:
      "L'orthodontie corrige progressivement la position des dents et l'occlusion, chez l'enfant comme chez l'adulte, grâce à des appareils fixes ou amovibles choisis selon la nature du désalignement et les objectifs du traitement.",
    points: [
      "Bilan orthodontique complet",
      "Appareils multi-attaches ou amovibles",
      "Suivi régulier de l'évolution du traitement",
      "Prise en charge dès l'enfance ou à l'âge adulte",
    ],
  },
  {
    slug: "invisalign",
    name: "Invisalign",
    fdi: "23",
    short:
      "Aligner les dents avec des gouttières transparentes amovibles, quasiment invisibles au quotidien.",
    description:
      "Invisalign propose une série de gouttières transparentes sur-mesure, à changer régulièrement, qui déplacent progressivement les dents vers leur position idéale — sans bagues ni fils métalliques, pour un traitement discret et confortable.",
    points: [
      "Gouttières transparentes sur-mesure",
      "Traitement discret, amovible au quotidien",
      "Simulation numérique du résultat final",
      "Contrôles réguliers de la progression",
    ],
  },
  {
    slug: "pedodontie",
    name: "Pédodontie",
    fdi: "55",
    short:
      "Des soins dentaires adaptés aux enfants, dans un climat rassurant et pédagogique.",
    description:
      "La pédodontie accompagne la santé bucco-dentaire des plus jeunes, de la première visite aux soins des dents de lait, avec une approche douce et pédagogique pour familiariser l'enfant avec le cabinet dentaire dès le plus jeune âge.",
    points: [
      "Approche douce, adaptée aux enfants",
      "Prévention et suivi de la croissance dentaire",
      "Soins des dents de lait",
      "Sensibilisation à l'hygiène bucco-dentaire",
    ],
  },
];

export const values = [
  {
    title: "Équipements modernes",
    description:
      "Imagerie dentaire numérique et outils de diagnostic récents pour des soins précis, du premier examen au suivi post-traitement.",
  },
  {
    title: "Soins confortables",
    description:
      "Des techniques d'anesthésie modernes et une approche à l'écoute, pensées pour réduire l'appréhension liée aux soins dentaires.",
  },
  {
    title: "Tarifs transparents",
    description:
      "Un devis clair est présenté avant chaque intervention, sans surprise, avec des explications détaillées sur chaque étape du traitement.",
  },
  {
    title: "Formation continue",
    description:
      "Le Dr. Lahrach suit régulièrement des formations en implantologie et en esthétique dentaire pour proposer des soins à jour.",
  },
];
