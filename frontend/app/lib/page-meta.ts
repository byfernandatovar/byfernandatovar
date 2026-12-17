import { localeFromPath } from "./locale";

const pages: Record<string, readonly [readonly [string, string], readonly [string, string]]> = {
  "home": [
    [
      "Fernanda Tovar · Fotografía de bodas y retratos",
      "Fernanda Tovar · Wedding and portrait photographer"
    ],
    [
      "Fotografía de bodas, parejas y retratos. Una mirada editorial y documental para contar lo que sucede de verdad.",
      "Wedding, couple, and portrait photography. An editorial eye and a documentary approach to the moments that happen naturally."
    ]
  ],
  "about": [
    [
      "Sobre mí | Fernanda Tovar",
      "About | Fernanda Tovar"
    ],
    [
      "Soy Fer, fotógrafa desde hace 13 años. Me gusta observar con calma y hacer fotografías que, años después, todavía se sientan vivas.",
      "I’m Fer. I’ve been a photographer for 13 years. I like to watch quietly and make photographs that still feel alive years later."
    ]
  ],
  "contact": [
    [
      "Contacto | Fernanda Tovar",
      "Contact | Fernanda Tovar"
    ],
    [
      "Cuéntenme de su boda: la fecha, el lugar y los momentos que quieren recordar. Me encantará leerlos.",
      "Tell me about your wedding: the date, the place, and the moments you want to remember. I’d love to hear from you."
    ]
  ],
  "pricing": [
    [
      "Precios | Fernanda Tovar",
      "Pricing | Fernanda Tovar"
    ],
    [
      "Paquetes de fotografía y video para bodas en León y bodas destino. Consulta precios, coberturas y condiciones.",
      "Photography and film packages for weddings in León and destination weddings. See prices, coverage, and booking terms."
    ]
  ],
  "leon": [
    [
      "Precios de bodas en León | Fernanda Tovar",
      "León wedding pricing | Fernanda Tovar"
    ],
    [
      "Paquetes de fotografía y video para bodas en León, con cobertura de 10 y 12 horas. Precios en pesos mexicanos.",
      "Photography and film packages for weddings in León, with 10 or 12 hours of coverage. All prices are in Mexican pesos."
    ]
  ],
  "destino": [
    [
      "Precios de bodas destino | Fernanda Tovar",
      "Destination wedding pricing | Fernanda Tovar"
    ],
    [
      "Fotografía y video para bodas destino. Coberturas de 10 y 12 horas, con viáticos incluidos dentro de México.",
      "Photography and film for destination weddings. Choose 10 or 12 hours of coverage, with travel expenses included within Mexico."
    ]
  ],
  "portfolio": [
    [
      "Portafolio | Fernanda Tovar",
      "Portfolio | Fernanda Tovar"
    ],
    [
      "Bodas, retratos, parejas y momentos que he tenido la suerte de fotografiar. Conoce mi trabajo.",
      "Weddings, portraits, couples, and moments I’ve had the chance to photograph. Take a look at my work."
    ]
  ],
  "weddings": [
    [
      "Bodas | Fernanda Tovar",
      "Weddings | Fernanda Tovar"
    ],
    [
      "Fotografías de bodas: las miradas, los abrazos y todo lo que sucede alrededor.",
      "Wedding photographs: the looks, the embraces, and everything happening around them."
    ]
  ],
  "portraits": [
    [
      "Retratos | Fernanda Tovar",
      "Portraits | Fernanda Tovar"
    ],
    [
      "Retratos personales con luz natural y una mirada atenta.",
      "Personal portraits with natural light and a thoughtful eye."
    ]
  ],
  "moments": [
    [
      "Momentos | Fernanda Tovar",
      "Moments | Fernanda Tovar"
    ],
    [
      "Fotografía documental de los gestos y momentos de la vida cotidiana.",
      "Documentary photographs of the gestures and moments of everyday life."
    ]
  ],
  "couples": [
    [
      "Parejas | Fernanda Tovar",
      "Couples | Fernanda Tovar"
    ],
    [
      "Sesiones de pareja para contar su historia, con calma y a su manera.",
      "Couple sessions to tell your story, at your own pace and in your own way."
    ]
  ]
};

export function pageMeta(pathname: string, page: string, image: string, { noindex = false } = {}) {
  const locale = localeFromPath(pathname);
  const index = locale === "es" ? 0 : 1;
  const [titles, descriptions] = pages[page];
  const title = titles[index];
  const description = descriptions[index];
  return [
    { title },
    { name: "description", content: description },
    ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { property: "og:locale", content: locale === "es" ? "es_MX" : "en_US" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}
