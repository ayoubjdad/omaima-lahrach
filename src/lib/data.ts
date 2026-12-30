export const clinic = {
  doctorName: "Dr. Omaima Lahrach",
  clinicName: "Centre Dentaire & d'esthétique",
  tagline: "Des soins de confiance pour chaque étape de votre sourire",
  phone: "07 68 24 97 25",
  phoneHref: "tel:+212768249725",
  whatsapp: "https://wa.me/212768249725",
  /** Laisser null tant que l'adresse e-mail du cabinet n'est pas confirmée. */
  email: null as string | null,
  address: "Imm. N° 21-22, Apt. N° 2, El Hofra, Rue El Hansali",
  city: "Settat",
  country: "Maroc",
  geo: { lat: 32.9982354, lng: -7.6190752 },
  hours: [
    { days: "Lundi", time: "09h00 – 13h00 / 15h00 – 18h00" },
    { days: "Mardi", time: "09h00 – 16h30 (continu)" },
    { days: "Mercredi", time: "09h00 – 13h00 / 15h00 – 18h00" },
    { days: "Jeudi", time: "09h00 – 16h30 (continu)" },
    { days: "Vendredi", time: "09h00 – 13h00 / 15h00 – 18h00" },
    { days: "Samedi", time: "09h30 – 13h00" },
    { days: "Dimanche", time: "Fermé" },
  ],
  mapEmbed:
    "https://maps.google.com/maps?q=Centre%20dentaire%20dr%20omaima%20lahrach%2C%20Settat&hl=fr&z=17&output=embed",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Centre%20dentaire%20dr%20omaima%20lahrach&destination_place_id=ChIJ_cRHAAAFpg0RyYrOyTZkaRw",
  instagram: "https://www.instagram.com/centre_dentaire_lahrach_omaima/",
};

const split: [string, string][] = [
  ["09:00", "13:00"],
  ["15:00", "18:00"],
];
const nonStop: [string, string][] = [["09:00", "16:30"]];

/** Plages d'ouverture (0 = dimanche … 6 = samedi), utilisées par le formulaire. */
export const openingHours: Record<number, [string, string][]> = {
  0: [],
  1: split,
  2: nonStop,
  3: split,
  4: nonStop,
  5: split,
  6: [["09:30", "13:00"]],
};

/** Photos réelles du cabinet et vidéo publiée sur son Instagram. */
export const media = {
  docteure: "/images/docteure.webp",
  instruments: "/images/instruments.webp",
  reel: "https://www.instagram.com/reel/DhYGmcJNA38/",
};

/** Consultation esthétique gratuite, à distance. */
export const visio = {
  minutes: 15,
  /** 0 = dimanche, 1 = lundi … 6 = samedi */
  days: [1, 5],
  daysLabel: "lundi et vendredi",
};

/**
 * Médecin qui réalise les injections (nom, spécialité, n° d'inscription à l'Ordre).
 * À renseigner avant la mise en ligne : s'affiche sur les pages Esthétique.
 */
export const injector: string | null = null;

/** Fiche Google Maps du cabinet : source unique des avis affichés. */
export const googleReviews = {
  url: "https://www.google.com/maps/search/?api=1&query=Centre%20dentaire%20dr%20omaima%20lahrach&query_place_id=ChIJ_cRHAAAFpg0RyYrOyTZkaRw",
  rating: "5,0",
  count: 48,
  checkedOn: "décembre 2026",
};

export type Review = { name: string; date: string; text: string };

/** Avis recopiés mot pour mot depuis Google Maps, avec le prénom de l'auteur. */
export const reviews: Review[] = [
  {
    name: "Nora T.",
    date: "Décembre 2026",
    text: "Une excellente dentiste, très professionnelle et à l’écoute de ses patients. Elle prend le temps de bien expliquer chaque étape avec beaucoup de patience et de gentillesse. Son accueil est chaleureux, son travail est soigné et de grande qualité. On se sent vraiment en confiance entre ses mains. Je la recommande vivement et la remercie pour son excellent travail !",
  },
  {
    name: "Abir K.",
    date: "Été 2026",
    text: "Une dentiste formidable, Très professionnelle, douce et à l’écoute, elle sait mettre à l'aise dès les premières minutes.. Allez-y en toute confiance ❤️",
  },
  {
    name: "Maryeme M.",
    date: "Été 2026",
    text: "Je recommande vivement ce centre dentaire. L’équipe est très professionnelle, accueillante et bienveillante. Les soins sont de grande qualité et le personnel est toujours à l’écoute. L’accueil et la prise en charge sont excellents. Je suis très satisfaite de mon expérience et je recommande ce centre sans hésitation.",
  },
  {
    name: "Hajar B.",
    date: "Septembre 2026",
    text: "Merci beaucoup Docteur pour votre excellent travail, votre professionnalisme et votre bienveillance. Je suis très satisfaite de votre prise en charge. Je vous recommande vivement",
  },
  {
    name: "Hamza S.",
    date: "Été 2026",
    text: "Je tiens à remercier chaleureusement le Centre Dentaire Dr Oumaima Lahrach à Settat pour son excellent accueil, son professionnalisme et la qualité des soins. Toute l’équipe est bienveillante, à l’écoute et met les patients en confiance. Merci pour votre gentillesse et votre sérieux. Je recommande ce centre dentaire sans hésitation.",
  },
];

export type BeforeAfter = { title: string; before: string; after: string };

/**
 * Photos avant / après, avec l'accord écrit des patients.
 * La section reste masquée tant que la liste est vide.
 */
export const beforeAfter: Record<Category, BeforeAfter[]> = {
  dentaire: [],
  esthetique: [],
};

export type Category = "dentaire" | "esthetique";

export const categories: Record<
  Category,
  { label: string; title: string; intro: string; image: string }
> = {
  dentaire: {
    label: "Dentaire",
    title: "Soigner, réparer, prévenir",
    intro:
      "Du contrôle annuel à l'implant, en passant par le blanchiment et les facettes.",
    image: "/images/implants.webp",
  },
  esthetique: {
    label: "Esthétique",
    title: "Soins esthétiques du visage",
    intro:
      "Botox, filler et skinbooster : ce que fait chaque injection, comment elle se déroule et ce qu'il faut savoir avant.",
    image: "/images/esthetique.webp",
  },
};

/** Services pratiques du cabinet (page d'accueil). */
export const practical = [
  {
    title: "Urgences dentaires",
    description: "Une douleur, une dent cassée : consultation possible le jour même.",
  },
  {
    title: "Première consultation esthétique en visio",
    description: `${visio.minutes} minutes gratuites en appel vidéo WhatsApp, le ${visio.daysLabel}.`,
  },
  {
    title: "Devis avant chaque traitement",
    description: "Le coût et les étapes vous sont expliqués avant de commencer.",
  },
  {
    title: "Imagerie numérique sur place",
    description: "Le diagnostic se fait au cabinet, dès le premier examen.",
  },
];

export type Service = {
  slug: string;
  image: string;
  imageAlt: string;
  name: string;
  short: string;
  description: string;
  points: string[];
  /** Déroulement du soin, étape par étape. */
  steps: string[];
  /** Précautions et effets possibles (injections). */
  precautions?: string[];
  category: Category;
};

export const services: Service[] = [
  {
    slug: "traitement-des-caries",
    image: "/images/caries.webp",
    imageAlt: "Dentiste examinant des images 3D de dents",
    name: "Traitement des caries",
    short:
      "Détection précoce et soin des caries pour stopper leur évolution et préserver la dent naturelle.",
    description:
      "Une carie non traitée progresse silencieusement jusqu'à atteindre la pulpe dentaire. Le Dr. Lahrach réalise un diagnostic précis, à l'œil et, si nécessaire, par imagerie numérique, avant de nettoyer et d'obturer la dent avec des matériaux composites de teinte naturelle, pour un résultat à la fois solide et esthétique.",
    points: [
      "Diagnostic par imagerie dentaire numérique",
      "Obturations composites de teinte naturelle",
      "Anesthésie moderne pour un soin confortable",
      "Conseils de prévention personnalisés",
    ],
    steps: [
      "Examen et radio pour mesurer l'étendue de la carie",
      "Anesthésie locale, puis retrait de la partie abîmée",
      "Reconstitution de la dent en composite, dans sa teinte",
      "Réglage de la morsure et polissage",
    ],
    category: "dentaire",
  },
  {
    slug: "detartrage-et-prevention",
    image: "/images/detartrage.webp",
    imageAlt: "Examen des dents avec un miroir et un instrument de détartrage",
    name: "Détartrage et prévention bucco-dentaire",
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
    steps: [
      "Contrôle des dents et des gencives",
      "Retrait du tartre aux ultrasons",
      "Polissage des surfaces",
      "Conseils de brossage et date du prochain contrôle",
    ],
    category: "dentaire",
  },
  {
    slug: "blanchiment-dentaire",
    image: "/images/blanchiment.webp",
    imageAlt: "Sourire aux dents blanches",
    name: "Blanchiment dentaire",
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
    steps: [
      "Examen préalable : dents et gencives doivent être saines",
      "Relevé de la teinte de départ et protection des gencives",
      "Application du gel par le dentiste",
      "Comparaison des teintes et consignes pour les jours suivants",
    ],
    category: "dentaire",
  },
  {
    slug: "facettes-dentaires",
    image: "/images/facettes.webp",
    imageAlt: "Gros plan d'un sourire aux dents régulières",
    name: "Facettes dentaires",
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
    steps: [
      "Échange sur le résultat souhaité et photos du sourire",
      "Simulation de la forme et de la teinte",
      "Préparation des dents et empreinte",
      "Essayage, puis collage des facettes",
    ],
    category: "dentaire",
  },
  {
    slug: "implants-dentaires",
    image: "/images/implants.webp",
    imageAlt: "Modèle montrant un implant dentaire dans la gencive",
    name: "Implantologie",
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
    steps: [
      "Bilan et imagerie pour vérifier le volume d'os",
      "Pose de l'implant sous anesthésie locale",
      "Cicatrisation, le plus souvent quelques mois",
      "Pose de la couronne sur l'implant",
    ],
    category: "dentaire",
  },
  {
    slug: "couronnes-et-bridges",
    image: "/images/couronnes-bridges.webp",
    imageAlt: "Couronnes en céramique posées sur un modèle dentaire",
    name: "Couronnes et bridges",
    short:
      "Restaurer une dent très abîmée ou remplacer une ou plusieurs dents manquantes.",
    description:
      "Les couronnes et bridges fixes permettent de restaurer les dents très abîmées ou de remplacer une ou plusieurs dents manquantes. Réalisés sur mesure, ils assurent une fonction masticatoire optimale tout en retrouvant un sourire esthétique et harmonieux.",
    points: [
      "Restauration des dents très abîmées",
      "Remplacement d'une ou plusieurs dents",
      "Fabrication sur mesure",
      "Teinte accordée aux dents voisines",
    ],
    steps: [
      "Examen clinique et évaluation des dents à restaurer ou remplacer.",
      "Préparation des dents et prise d'empreintes ou scan numérique.",
      "Pose de prothèses provisoires pendant la fabrication, si nécessaire.",
      "Essayage, ajustements et pose définitive.",
    ],
    category: "dentaire",
  },
  {
    slug: "protheses-dentaires",
    image: "/images/protheses.webp",
    imageAlt: "Modèle de mâchoire complète",
    name: "Prothèses amovibles",
    short:
      "Des appareils amovibles, partiels ou complets, pour remplacer plusieurs dents.",
    description:
      "La prothèse amovible remplace plusieurs dents, ou toute une arcade. Elle est conçue sur mesure pour restaurer la mastication et l'esthétique du sourire, avec un confort adapté à chaque patient.",
    points: [
      "Prothèses partielles ou complètes",
      "Conception sur mesure",
      "Ajustements pour un confort optimal",
      "Conseils d'entretien au quotidien",
    ],
    steps: [
      "Examen et choix de la prothèse",
      "Prise d'empreinte",
      "Essayage et ajustements",
      "Pose et contrôle du confort",
    ],
    category: "dentaire",
  },
  {
    slug: "orthodontie",
    image: "/images/orthodontie.webp",
    imageAlt: "Modèle de mâchoire avec des bagues métalliques",
    name: "Orthodontie (bagues)",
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
    steps: [
      "Bilan : photos, radios et empreintes",
      "Plan de traitement, durée estimée et devis",
      "Pose des bagues ou de l'appareil",
      "Contrôles réguliers, puis contention pour garder le résultat",
    ],
    category: "dentaire",
  },
  {
    slug: "invisalign",
    image: "/images/invisalign.webp",
    imageAlt: "Personne plaçant une gouttière transparente",
    name: "Gouttières transparentes (Invisalign)",
    short:
      "Aligner les dents avec des gouttières transparentes amovibles, quasiment invisibles au quotidien.",
    description:
      "Invisalign propose une série de gouttières transparentes sur-mesure, à changer régulièrement, qui déplacent progressivement les dents vers leur position idéale, sans bagues ni fils métalliques, pour un traitement discret et confortable.",
    points: [
      "Gouttières transparentes sur-mesure",
      "Traitement discret, amovible au quotidien",
      "Simulation numérique du résultat final",
      "Contrôles réguliers de la progression",
    ],
    steps: [
      "Bilan et empreinte numérique",
      "Simulation du déplacement des dents",
      "Port des gouttières, changées régulièrement",
      "Contrôles au cabinet, puis contention",
    ],
    category: "dentaire",
  },
  {
    slug: "pedodontie",
    image: "/images/pedodontie.webp",
    imageAlt: "Brosses à dents colorées",
    name: "Pédodontie",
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
    steps: [
      "Première visite de découverte, sans précipitation",
      "Examen des dents de lait et de la croissance",
      "Soin adapté à l'âge de l'enfant, si nécessaire",
      "Conseils de brossage et d'alimentation pour les parents",
    ],
    category: "dentaire",
  },
  {
    slug: "botox",
    image: "/images/botox.webp",
    imageAlt: "Injection au niveau du front",
    name: "Botox",
    short:
      "Détendre certains muscles du visage pour atténuer les rides d'expression.",
    description:
      "La toxine botulique est un médicament injecté en très petites doses dans des muscles précis du visage. Le muscle se contracte moins et la ride qu'il creuse s'atténue : front, ride du lion entre les sourcils, pattes d'oie. L'effet s'installe en quelques jours et reste temporaire, en général de trois à six mois.",
    points: [
      "Front, ride du lion, pattes d'oie",
      "Séance courte, sans hospitalisation",
      "Effet progressif sur quelques jours",
      "Résultat temporaire, trois à six mois en général",
    ],
    steps: [
      "Consultation : antécédents, traitements en cours, attentes",
      "Repérage des muscles et des points d'injection",
      "Injections avec une aiguille très fine",
      "Consignes pour les heures suivantes, puis contrôle si besoin",
    ],
    precautions: [
      "Déconseillé pendant la grossesse et l'allaitement",
      "Signalez toute maladie neuromusculaire, allergie ou prise d'anticoagulants",
      "Effets possibles : petits bleus, maux de tête",
      "En cas de symptôme inhabituel après la séance, contactez sans attendre le cabinet ou les urgences",
    ],
    category: "esthetique",
  },
  {
    slug: "filler-acide-hyaluronique",
    image: "/images/filler.webp",
    imageAlt: "Injection au niveau des lèvres",
    name: "Filler (acide hyaluronique)",
    short:
      "Redonner du volume ou combler un creux\u00a0: lèvres, sillons, pommettes, menton.",
    description:
      "Le filler est un gel d'acide hyaluronique injecté sous la peau pour combler un pli ou restaurer un volume. Le résultat se voit rapidement, puis s'affine quand le gonflement des premiers jours disparaît. Le produit se résorbe avec le temps, en six à dix-huit mois selon la zone et le gel utilisé.",
    points: [
      "Lèvres, sillons, pommettes, menton",
      "Gel résorbable d'acide hyaluronique",
      "Quantité décidée avec vous, zone par zone",
      "Résultat temporaire, six à dix-huit mois en général",
    ],
    steps: [
      "Consultation et analyse des volumes du visage",
      "Choix du gel, des zones et de la quantité, avec devis",
      "Désinfection, anesthésie locale si besoin, puis injection",
      "Consignes de suivi et contrôle du résultat",
    ],
    precautions: [
      "Déconseillé pendant la grossesse et l'allaitement, ou en cas d'infection de la peau",
      "Signalez vos allergies, une maladie auto-immune et les produits déjà injectés",
      "Effets fréquents : rougeur, gonflement et bleus pendant quelques jours",
      "Appelez en urgence si la peau blanchit, si la douleur est forte ou si la vue se trouble",
    ],
    category: "esthetique",
  },
  {
    slug: "skinbooster",
    image: "/images/skinbooster.webp",
    imageAlt: "Gels transparents sur fond beige",
    name: "Skinbooster",
    short:
      "Hydrater la peau en profondeur pour améliorer son éclat et sa souplesse, sans changer les volumes.",
    description:
      "Le skinbooster est un acide hyaluronique très fluide, réparti en micro-injections dans la peau du visage, du cou ou des mains. Contrairement au filler, il ne cherche pas à donner du volume : il améliore l'hydratation et la texture de la peau. Le résultat est progressif et demande souvent plusieurs séances.",
    points: [
      "Visage, cou, décolleté, mains",
      "Hydratation et texture de la peau",
      "Pas de modification des volumes",
      "Souvent plusieurs séances, espacées de quelques semaines",
    ],
    steps: [
      "Consultation et examen de la peau",
      "Crème anesthésiante si besoin",
      "Micro-injections réparties sur la zone",
      "Consignes de soin et programmation de la séance suivante",
    ],
    precautions: [
      "Déconseillé pendant la grossesse et l'allaitement, ou en cas d'infection de la peau",
      "Signalez vos allergies et vos traitements, surtout les anticoagulants",
      "Effets fréquents : petites papules, rougeurs et bleus pendant quelques jours",
      "Appelez en urgence si la peau blanchit, si la douleur est forte ou si la vue se trouble",
    ],
    category: "esthetique",
  },
];

export const servicesBy = (category: Category) =>
  services.filter((s) => s.category === category);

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
];
