export const ritualesSection = {
  title: "Rituales Curados",
  subtitle:
    "Vive la experiencia de nuestros tratamientos exclusivos diseñados para restaurar el equilibrio de tu cuerpo y mente.",
};

export const ritualesCards = [
  {
    id: "masajes-holisticos",
    image: "/images/rituales/masajes-holisticos.png",
    imageAlt: "Masajes holísticos con aromaterapia",
    title: "Masajes Holísticos",
    description:
      "Técnicas de tejido profundo y aromaterapia para liberar la tensión acumulada e invitar a una relajación profunda.",
    ctaText: "EXPLORAR MASAJES",
    ctaHref: "#masajes",
  },
  {
    id: "faciales-organicos",
    image: "/images/rituales/faciales-organicos.png",
    imageAlt: "Faciales orgánicos y cuidado de la piel",
    title: "Faciales Orgánicos",
    description:
      "Utilizando extractos botánicos y precisión clínica para restaurar tu resplandor natural y juvenil.",
    ctaText: "DESCUBRIR CUIDADO DE LA PIEL",
    ctaHref: "#faciales",
  },
  {
    id: "rituales-bienestar",
    image: "/images/rituales/rituales-bienestar.png",
    imageAlt: "Rituales de bienestar",
    title: "Rituales de Bienestar",
    description:
      "Viajes multisensoriales que combinan calor, agua y meditación para un reinicio completo.",
    ctaText: "VER RITUALES",
    ctaHref: "#rituales-bienestar",
  },
];

export const atmosferaSection = {
  title: "Nuestra Atmósfera",
};

export type AtmosferaImageItem = {
  type: "image";
  id: string;
  imageUrl: string;
  alt: string;
};

export type AtmosferaCardItem = {
  type: "card";
  id: string;
  title: string;
  lines: string[];
};

export type AtmosferaItem = AtmosferaImageItem | AtmosferaCardItem;

export const atmosferaItems: AtmosferaItem[] = [
  {
    type: "image",
    id: "sala-descanso",
    imageUrl:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    alt: "Sala de descanso del spa con sillones y plantas",
  },
  {
    type: "image",
    id: "camilla-spa",
    imageUrl:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80",
    alt: "Camilla de madera con toallas en el spa",
  },
  {
    type: "image",
    id: "piscina",
    imageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBWQXv15HTg05XvYZdP-QJ8DYbyn33bDmCDmFRjFCFqSZkRCjap57Yj3ZslA7yCuY8rlKWeshzQjtHc0hFXWKsbq0S6n2FVudnMCpBKIgfGHOmHluYA_GCHwtAev7FAINrK_857xfhoFQm6QVSiPlIJfyXBqvMJCFqdmtMpYqOd_1TpRa2QQqDP-dlgbeCrNaHkRZOBwGxc388QG2caAFobJYdFrzFtE6CFQqkcD985RBQ4G24rJRfJ1Kk1jaPzupGRkcPYskf59vo",
    alt: "Piscina con palmeras y cielo azul",
  },
  {
    type: "card",
    id: "product-detail",
    title: "PRODUCT DETAIL",
    lines: ["MINIMAL. BODI. MAGICAL.", "TAKE CARE FOR SKIN."],
  },
  {
    type: "image",
    id: "vela",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIKYyRUxl9lBWdZzV47EjI7yWHltQb-dxtdKURxmkoEzU2By_f4IOIpjVmytj6iuRkhOr1qM2oLJbS6pIDSgeuiyK9_tK1Aya_-UxeA0cj_mGlnjLZMhA0tzDpZH2wlg2JaA3ljge61TKXHSkn9dzrM4neL48B-pQDdWWtOxBYFasWlQ4aQWgFHeoZBI0Hr9jrIeRvnWMvB-EwaeNpeYcky4ZALC0MnW_Unq74TRZakCj2i7dOyDCLf9WO3FBMPsxkP7cSoLjmLlg",
    alt: "Vela aromática en portavelas de cristal",
  },
  {
    type: "image",
    id: "yoga",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAE1_Fkvdmzg6dSvmntsVMcvT_UEfXeyjHHIBsQ3bQOecm5rNNt-9HemiVtUmwwdoO0izHglxtHN-w1XWY_9cOxl0Ntcai4I1zpa6_0fBzT0fM_hX8QiyGJ8q5fsdwE6ROFqMAbn_efZzGLFl0Akr-k5fNkYqbN4QcbEglCdVIlZaPGBvnWi9jWGQWCkbGOOX04NxBlIscE3MD2Ai7Lect81qeZTqRUimWejWpcWotS5stMpHOX0s8Jtd-gpo2eHqo1rWfQd_LStWU",
    alt: "Sala de yoga con esterillas y plantas",
  },
];

export const experienciasSection = {
  title: "Experiencias de Nuestros Huéspedes",
};

export type ExperienciaItem = {
  id: string;
  quote: string;
  name: string;
};

export const experienciasItems: ExperienciaItem[] = [
  {
    id: "elena-martinez",
    quote:
      "Una experiencia transformadora. La atención al detalle y la paz que se respira es inigualable.",
    name: "Elena Martínez",
  },
  {
    id: "julian-rivera",
    quote:
      "El santuario perfecto para desconectar del ruido de la ciudad. Salí sintiéndome renovado por completo.",
    name: "Julián Rivera",
  },
  {
    id: "sofia-alarcon",
    quote:
      "Los rituales de bienestar son simplemente sublimes. Recomiendo Pausa Spa a cualquiera que busque calidad y calidez.",
    name: "Sofía Alarcón",
  },
  {
    id: "carlos-mendoza",
    quote:
      "El masaje holístico superó todas mis expectativas. Personal atento y un espacio que invita a soltar todo.",
    name: "Carlos Mendoza",
  },
  {
    id: "lucia-fernandez",
    quote:
      "Vine por un día y me llevé una nueva forma de cuidarme. La atmósfera y los tratamientos son de otro nivel.",
    name: "Lucía Fernández",
  },
  {
    id: "andres-vargas",
    quote:
      "Llevo años buscando un lugar así. Discreto, elegante y con resultados que se notan. Volveré sin duda.",
    name: "Andrés Vargas",
  },
];

export const footerData = {
  brand: "Pausa Spa",
  description:
    "Un santuario dedicado al arte de bajar el ritmo. Nuestros expertos practicantes te invitan a redescubrir tu centro en un entorno de tranquilidad sin igual.",
  social: [
    { id: "instagram", label: "Instagram", href: "https://instagram.com" },
    { id: "facebook", label: "Facebook", href: "https://facebook.com" },
    { id: "pinterest", label: "Pinterest", href: "https://pinterest.com" },
  ],
  visitanos: {
    title: "VISITANOS",
    address: ["Calle del Bienestar 8", "28001 Madrid"],
    phone: "(91) 123 45 67",
    email: "hola@pausaspa.com",
  },
  horario: {
    title: "HORARIO",
    lines: [
      "Lun-Vie: 9:00 - 20:00",
      "Sáb: 10:00 - 19:00",
      "Dom: 10:00 - 18:00",
    ],
  },
  copyright: "© 2024 PAUSA SPA WELLNESS CENTER. TODOS LOS DERECHOS RESERVADOS.",
  links: [
    { label: "Política de privacidad", href: "#privacidad" },
    { label: "Términos de servicio", href: "#terminos" },
  ],
};

export const tabs = [
  {
    id: "home",
    name: "Inicio",
    path: "#inicio",
    // icon: FaHome,
  },
  {
    id: "rituals",
    name: "Rituales",
    path: "#rituales",
    // icon: GiLotusFlower,
  },
  {
    id: "atmosphere",
    name: "Atmósfera",
    path: "#atmosfera",
    // icon: MdOutlineWbIncandescent,
  },
  {
    id: "experiences",
    name: "Experiencias",
    path: "#experiencias",
    // icon: FiFeather,
  },
];
