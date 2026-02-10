// Internationalization (i18n) Configuration
// Supports multiple languages including RTL (Arabic)

const translations = {
  en: {
    nav: {
      home: "Home",
      timeline: "Timeline",
      features: "Features",
      newsletter: "Newsletter",
    },
    hero: {
      title: "Sustainability Through the Ages",
      motto: "Intel Inside®. Powerful Productivity Outside.",
      description:
        "Explore Intel's journey through time, discovering how our commitment to innovation has shaped a more sustainable future for technology and our planet.",
    },
    features: {
      title: "Our Commitment to Sustainability",
      learnMore: "Learn More About Our Impact",
      climate: {
        title: "Climate Action",
        description:
          "Committed to net-zero emissions by 2040, investing in renewable energy and sustainable manufacturing practices across all global operations.",
      },
      water: {
        title: "Water Conservation",
        description:
          "Leading efforts in water restoration and conservation, ensuring responsible water usage in all manufacturing processes and facilities.",
      },
      circular: {
        title: "Circular Economy",
        description:
          "Driving zero waste-to-landfill initiatives and promoting recycling, reuse, and responsible product lifecycle management.",
      },
    },
    timeline: {
      title: "Our Journey",
      scrollHint: "← Scroll to explore the timeline →",
      cards: {
        1968: {
          title: "Intel Founded",
          description:
            "Robert Noyce and Gordon Moore rename the newly formed company NM Electronics to Intel Corporation, laying the foundation for decades of technological innovation.",
        },
        1971: {
          title: "First Microprocessor",
          description:
            "Intel debuts the 4004, the world's first commercial microprocessor, igniting the microprocessor revolution and propelling the future of computing devices.",
        },
        1978: {
          title: "8086 Processor",
          description:
            "Launch of the 8086 processor, establishing the x86 architecture that drives countless PCs and servers in the modern era.",
        },
        1985: {
          title: "386 Processor",
          description:
            "Intel introduces the 386 processor with 32-bit architecture, ushering in a new era of performance and multitasking for personal computers.",
        },
        2006: {
          title: "Peak GHG Emissions",
          description:
            "This year marks Intel's highest annual greenhouse gas emissions for operations. Over subsequent years, Intel invests heavily in chemical abatement, renewable energy, and energy-efficient manufacturing to reverse this trend.",
        },
        2020: {
          title: "RISE Strategy",
          description:
            "Intel launches its RISE (Responsible, Inclusive, Sustainable, Enabling) strategy and 2030 goals, aiming to drive industry-wide progress on climate action, water stewardship, and waste reduction.",
        },
        2022: {
          title: "Net-Zero By 2040",
          description:
            "Intel announces its commitment to achieve net-zero greenhouse gas emissions (Scope 1 and 2) across its global operations by 2040, building on years of environmental initiatives.",
        },
        2023: {
          title: "Renewable Electricity",
          description:
            "The company achieves 99% renewable electricity usage worldwide, helping to drastically lower carbon emissions and driving progress toward Intel's long-term sustainability goals.",
        },
        2024: {
          title: "Sustainability Summit",
          description:
            "Intel hosts its first Sustainability Summit, uniting suppliers, government officials, and industry leaders to collaborate on next-generation sustainable semiconductor manufacturing.",
        },
      },
    },
    faq: {
      title: "Frequently Asked Questions",
      q1: {
        question: "What is Intel's net-zero commitment?",
        answer:
          "Intel is committed to achieving net-zero greenhouse gas emissions across our global operations by 2040. This includes Scope 1 and 2 emissions and reflects our dedication to addressing climate change through renewable energy, energy efficiency, and innovative manufacturing processes.",
      },
      q2: {
        question: "How does Intel conserve water?",
        answer:
          "Intel implements advanced water conservation and restoration programs. We invest in local watersheds, use recycled water in our manufacturing processes, and have restored billions of gallons of water to communities. Our goal is to achieve net positive water use.",
      },
      q3: {
        question: "What is the RISE strategy?",
        answer:
          "RISE stands for Responsible, Inclusive, Sustainable, and Enabling. It's Intel's integrated strategy launched in 2020 to drive progress on climate, water, waste, and social responsibility while enabling sustainable technology innovation across the industry.",
      },
      q4: {
        question: "How can I learn more about Intel's sustainability efforts?",
        answer:
          "You can subscribe to our sustainability newsletter, read our annual Corporate Responsibility Report, or visit Intel's sustainability website for detailed information about our environmental initiatives, goals, and progress.",
      },
    },
    modal: {
      title: "Our Sustainability Impact",
      renewable: {
        title: "99% Renewable",
        desc: "Global renewable electricity usage achieved in 2023",
      },
      water: {
        title: "Billions Restored",
        desc: "Gallons of water restored to local communities",
      },
      waste: {
        title: "Zero Waste",
        desc: "Multiple facilities achieving zero waste to landfill",
      },
      emissions: {
        title: "Net-Zero 2040",
        desc: "Committed to net-zero greenhouse gas emissions",
      },
      footer:
        "Our commitment goes beyond technology. We're investing in people, communities, and the planet to create lasting positive impact for generations to come.",
      close: "Close",
      subscribe: "Subscribe to Updates",
    },
    newsletter: {
      title: "Join Our Sustainability Newsletter",
      description:
        "Stay updated with Intel's latest sustainability initiatives, innovations, and environmental impact reports.",
      form: {
        name: "Full Name",
        email: "Email Address",
        country: "Country",
        interest: "Primary Interest",
        selectCountry: "Select your country",
        selectInterest: "Select your interest",
        climate: "Climate Action",
        water: "Water Conservation",
        waste: "Waste Reduction",
        energy: "Renewable Energy",
        all: "All Sustainability Topics",
        privacy:
          "I agree to receive Intel's sustainability newsletter and understand that I can unsubscribe at any time.",
        subscribe: "Subscribe Now",
        nameError: "Please provide your full name.",
        emailError: "Please provide a valid email address.",
        privacyError: "You must agree to receive the newsletter.",
        success:
          "Thank you for subscribing! Check your email to confirm your subscription.",
      },
    },
    footer: {
      about: {
        title: "About Intel Sustainability",
        description:
          "Intel is committed to creating a more sustainable future through innovation, responsible manufacturing, and environmental stewardship.",
      },
      quickLinks: {
        title: "Quick Links",
        home: "Home",
        timeline: "Timeline",
        features: "Features",
        newsletter: "Newsletter",
      },
      resources: {
        title: "Resources",
        sustainability: "Sustainability Report",
        climate: "Climate Commitment",
        innovation: "Innovation Stories",
        careers: "Careers",
      },
      legal: {
        title: "Legal",
        privacy: "Privacy Policy",
        terms: "Terms of Use",
        cookies: "Cookie Policy",
        contact: "Contact Us",
      },
      copyright: "All rights reserved.",
      tagline: "Intel Inside®. Powerful Productivity Outside.",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      timeline: "الجدول الزمني",
      features: "المميزات",
      newsletter: "النشرة الإخبارية",
    },
    hero: {
      title: "الاستدامة عبر العصور",
      motto: "Intel Inside®. إنتاجية قوية في الخارج.",
      description:
        "استكشف رحلة Intel عبر الزمن، واكتشف كيف ساهم التزامنا بالابتكار في تشكيل مستقبل أكثر استدامة للتكنولوجيا وكوكبنا.",
    },
    features: {
      title: "التزامنا بالاستدامة",
      climate: {
        title: "العمل المناخي",
        description:
          "الالتزام بصافي انبعاثات صفرية بحلول عام 2040، والاستثمار في الطاقة المتجددة وممارسات التصنيع المستدامة في جميع العمليات العالمية.",
      },
      water: {
        title: "الحفاظ على المياه",
        description:
          "قيادة الجهود في استعادة المياه والحفاظ عليها، وضمان الاستخدام المسؤول للمياه في جميع عمليات ومرافق التصنيع.",
      },
      circular: {
        title: "الاقتصاد الدائري",
        description:
          "دفع مبادرات عدم وجود نفايات إلى مكب النفايات وتعزيز إعادة التدوير وإعادة الاستخدام وإدارة دورة حياة المنتج المسؤولة.",
      },
    },
    timeline: {
      title: "رحلتنا",
      scrollHint: "← مرر لاستكشاف الجدول الزمني →",
      cards: {
        1968: {
          title: "تأسيس Intel",
          description:
            "قام روبرت نويس وجوردون مور بتغيير اسم الشركة المشكلة حديثًا NM Electronics إلى Intel Corporation، مما وضع الأساس لعقود من الابتكار التكنولوجي.",
        },
        1971: {
          title: "أول معالج دقيق",
          description:
            "أطلقت Intel معالج 4004، أول معالج دقيق تجاري في العالم، مما أشعل ثورة المعالجات الدقيقة ودفع مستقبل أجهزة الحوسبة.",
        },
        1978: {
          title: "معالج 8086",
          description:
            "إطلاق معالج 8086، وإنشاء بنية x86 التي تشغل عددًا لا يحصى من أجهزة الكمبيوتر والخوادم في العصر الحديث.",
        },
        1985: {
          title: "معالج 386",
          description:
            "قدمت Intel معالج 386 مع بنية 32 بت، مما فتح عصرًا جديدًا من الأداء وتعدد المهام لأجهزة الكمبيوتر الشخصية.",
        },
        2006: {
          title: "ذروة انبعاثات الغازات الدفيئة",
          description:
            "يمثل هذا العام أعلى انبعاثات سنوية لغازات الدفيئة لشركة Intel للعمليات. على مدى السنوات اللاحقة، استثمرت Intel بكثافة في التخفيف الكيميائي والطاقة المتجددة والتصنيع الموفر للطاقة لعكس هذا الاتجاه.",
        },
        2020: {
          title: "استراتيجية RISE",
          description:
            "أطلقت Intel استراتيجيتها RISE (مسؤولة، شاملة، مستدامة، ممكّنة) وأهداف 2030، بهدف دفع التقدم على مستوى الصناعة بشأن العمل المناخي وإدارة المياه وتقليل النفايات.",
        },
        2022: {
          title: "صافي الصفر بحلول 2040",
          description:
            "أعلنت Intel عن التزامها بتحقيق صافي انبعاثات صفرية من غازات الدفيئة (النطاق 1 و 2) في جميع عملياتها العالمية بحلول عام 2040، بناءً على سنوات من المبادرات البيئية.",
        },
        2023: {
          title: "الكهرباء المتجددة",
          description:
            "حققت الشركة استخدام 99٪ من الكهرباء المتجددة في جميع أنحاء العالم، مما يساعد على خفض انبعاثات الكربون بشكل كبير ودفع التقدم نحو أهداف Intel طويلة الأجل للاستدامة.",
        },
        2024: {
          title: "قمة الاستدامة",
          description:
            "تستضيف Intel قمة الاستدامة الأولى، موحدة الموردين والمسؤولين الحكوميين وقادة الصناعة للتعاون في تصنيع أشباه الموصلات المستدامة من الجيل التالي.",
        },
      },
    },
    faq: {
      title: "الأسئلة الشائعة",
      q1: {
        question: "ما هو التزام Intel بصافي الصفر؟",
        answer:
          "تلتزم Intel بتحقيق صافي انبعاثات صفرية من غازات الدفيئة في جميع عملياتها العالمية بحلول عام 2040. يشمل ذلك انبعاثات النطاق 1 و 2 ويعكس تفانينا في معالجة تغير المناخ من خلال الطاقة المتجددة وكفاءة الطاقة وعمليات التصنيع المبتكرة.",
      },
      q2: {
        question: "كيف تحافظ Intel على المياه؟",
        answer:
          "تنفذ Intel برامج متقدمة للحفاظ على المياه واستعادتها. نستثمر في مستجمعات المياه المحلية، ونستخدم المياه المعاد تدويرها في عمليات التصنيع لدينا، وقد استعادنا مليارات الجالونات من المياه للمجتمعات. هدفنا هو تحقيق استخدام إيجابي صافٍ للمياه.",
      },
      q3: {
        question: "ما هي استراتيجية RISE؟",
        answer:
          "RISE تعني مسؤولة، شاملة، مستدامة، وممكّنة. إنها استراتيجية Intel المتكاملة التي تم إطلاقها في عام 2020 لدفع التقدم في المناخ والمياه والنفايات والمسؤولية الاجتماعية مع تمكين الابتكار التكنولوجي المستدام في جميع أنحاء الصناعة.",
      },
      q4: {
        question: "كيف يمكنني معرفة المزيد عن جهود Intel للاستدامة؟",
        answer:
          "يمكنك الاشتراك في نشرتنا الإخبارية للاستدامة، وقراءة تقرير المسؤولية المؤسسية السنوي، أو زيارة موقع Intel للاستدامة للحصول على معلومات مفصلة حول مبادراتنا البيئية وأهدافنا وتقدمنا.",
      },
    },
    modal: {
      title: "تأثيرنا على الاستدامة",
      renewable: {
        title: "99٪ متجددة",
        desc: "استخدام الكهرباء المتجددة العالمية المحققة في 2023",
      },
      water: {
        title: "مليارات مستعادة",
        desc: "جالونات من المياه المستعادة للمجتمعات المحلية",
      },
      waste: {
        title: "نفايات صفرية",
        desc: "مرافق متعددة تحقق نفايات صفرية إلى مكب النفايات",
      },
      emissions: {
        title: "صافي صفر 2040",
        desc: "الالتزام بصافي انبعاثات صفرية من غازات الدفيئة",
      },
      footer:
        "يتجاوز التزامنا التكنولوجيا. نحن نستثمر في الناس والمجتمعات والكوكب لخلق تأثير إيجابي دائم للأجيال القادمة.",
      close: "إغلاق",
      subscribe: "اشترك في التحديثات",
    },
    newsletter: {
      title: "انضم إلى نشرتنا الإخبارية للاستدامة",
      description:
        "ابق على اطلاع بأحدث مبادرات الاستدامة والابتكارات وتقارير التأثير البيئي من Intel.",
      form: {
        name: "الاسم الكامل",
        email: "عنوان البريد الإلكتروني",
        country: "البلد",
        interest: "الاهتمام الأساسي",
        selectCountry: "اختر بلدك",
        selectInterest: "اختر اهتمامك",
        climate: "العمل المناخي",
        water: "الحفاظ على المياه",
        waste: "تقليل النفايات",
        energy: "الطاقة المتجددة",
        all: "جميع مواضيع الاستدامة",
        privacy:
          "أوافق على تلقي نشرة Intel للاستدامة وأفهم أنه يمكنني إلغاء الاشتراك في أي وقت.",
        subscribe: "اشترك الآن",
        nameError: "يرجى تقديم اسمك الكامل.",
        emailError: "يرجى تقديم عنوان بريد إلكتروني صالح.",
        privacyError: "يجب أن توافق على تلقي النشرة الإخبارية.",
        success:
          "شكراً لك على الاشتراك! تحقق من بريدك الإلكتروني لتأكيد اشتراكك.",
      },
    },
    footer: {
      about: {
        title: "حول استدامة Intel",
        description:
          "تلتزم Intel بخلق مستقبل أكثر استدامة من خلال الابتكار والتصنيع المسؤول والإشراف البيئي.",
      },
      quickLinks: {
        title: "روابط سريعة",
        home: "الرئيسية",
        timeline: "الجدول الزمني",
        features: "المميزات",
        newsletter: "النشرة الإخبارية",
      },
      resources: {
        title: "الموارد",
        sustainability: "تقرير الاستدامة",
        climate: "التزام المناخ",
        innovation: "قصص الابتكار",
        careers: "الوظائف",
      },
      legal: {
        title: "قانوني",
        privacy: "سياسة الخصوصية",
        terms: "شروط الاستخدام",
        cookies: "سياسة ملفات تعريف الارتباط",
        contact: "اتصل بنا",
      },
      copyright: "جميع الحقوق محفوظة.",
      tagline: "Intel Inside®. إنتاجية قوية في الخارج.",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      timeline: "Cronología",
      features: "Características",
      newsletter: "Boletín",
    },
    hero: {
      title: "Sostenibilidad a Través de las Edades",
      motto: "Intel Inside®. Productividad Poderosa Afuera.",
      description:
        "Explore el viaje de Intel a través del tiempo, descubriendo cómo nuestro compromiso con la innovación ha dado forma a un futuro más sostenible para la tecnología y nuestro planeta.",
    },
    features: {
      title: "Nuestro Compromiso con la Sostenibilidad",
      climate: {
        title: "Acción Climática",
        description:
          "Comprometidos con emisiones netas cero para 2040, invirtiendo en energía renovable y prácticas de fabricación sostenibles en todas las operaciones globales.",
      },
      water: {
        title: "Conservación del Agua",
        description:
          "Liderando esfuerzos en restauración y conservación del agua, asegurando el uso responsable del agua en todos los procesos e instalaciones de fabricación.",
      },
      circular: {
        title: "Economía Circular",
        description:
          "Impulsando iniciativas de cero residuos a vertederos y promoviendo el reciclaje, la reutilización y la gestión responsable del ciclo de vida del producto.",
      },
    },
    timeline: {
      title: "Nuestro Viaje",
      scrollHint: "← Desplázate para explorar la línea de tiempo →",
      cards: {
        1968: {
          title: "Intel Fundada",
          description:
            "Robert Noyce y Gordon Moore renombran la empresa recién formada NM Electronics a Intel Corporation, sentando las bases para décadas de innovación tecnológica.",
        },
        1971: {
          title: "Primer Microprocesador",
          description:
            "Intel presenta el 4004, el primer microprocesador comercial del mundo, encendiendo la revolución de los microprocesadores e impulsando el futuro de los dispositivos informáticos.",
        },
        1978: {
          title: "Procesador 8086",
          description:
            "Lanzamiento del procesador 8086, estableciendo la arquitectura x86 que impulsa innumerables PC y servidores en la era moderna.",
        },
        1985: {
          title: "Procesador 386",
          description:
            "Intel presenta el procesador 386 con arquitectura de 32 bits, inaugurando una nueva era de rendimiento y multitarea para computadoras personales.",
        },
        2006: {
          title: "Pico de Emisiones GEI",
          description:
            "Este año marca las emisiones anuales más altas de gases de efecto invernadero de Intel para operaciones. Durante los años siguientes, Intel invierte en gran medida en reducción química, energía renovable y fabricación energéticamente eficiente para revertir esta tendencia.",
        },
        2020: {
          title: "Estrategia RISE",
          description:
            "Intel lanza su estrategia RISE (Responsable, Inclusiva, Sostenible, Habilitadora) y objetivos 2030, con el objetivo de impulsar el progreso a nivel industrial en acción climática, administración del agua y reducción de residuos.",
        },
        2022: {
          title: "Cero Neto Para 2040",
          description:
            "Intel anuncia su compromiso de lograr cero emisiones netas de gases de efecto invernadero (Alcance 1 y 2) en sus operaciones globales para 2040, basándose en años de iniciativas ambientales.",
        },
        2023: {
          title: "Electricidad Renovable",
          description:
            "La compañía logra un uso del 99% de electricidad renovable en todo el mundo, ayudando a reducir drásticamente las emisiones de carbono e impulsando el progreso hacia los objetivos de sostenibilidad a largo plazo de Intel.",
        },
        2024: {
          title: "Cumbre de Sostenibilidad",
          description:
            "Intel organiza su primera Cumbre de Sostenibilidad, uniendo a proveedores, funcionarios gubernamentales y líderes de la industria para colaborar en la fabricación sostenible de semiconductores de próxima generación.",
        },
      },
    },
    faq: {
      title: "Preguntas Frecuentes",
      q1: {
        question: "¿Cuál es el compromiso de cero neto de Intel?",
        answer:
          "Intel se compromete a lograr cero emisiones netas de gases de efecto invernadero en nuestras operaciones globales para 2040. Esto incluye las emisiones de Alcance 1 y 2 y refleja nuestra dedicación a abordar el cambio climático a través de energía renovable, eficiencia energética y procesos de fabricación innovadores.",
      },
      q2: {
        question: "¿Cómo conserva Intel el agua?",
        answer:
          "Intel implementa programas avanzados de conservación y restauración del agua. Invertimos en cuencas hidrográficas locales, usamos agua reciclada en nuestros procesos de fabricación y hemos restaurado miles de millones de galones de agua a las comunidades. Nuestro objetivo es lograr un uso neto positivo del agua.",
      },
      q3: {
        question: "¿Qué es la estrategia RISE?",
        answer:
          "RISE significa Responsable, Inclusiva, Sostenible y Habilitadora. Es la estrategia integrada de Intel lanzada en 2020 para impulsar el progreso en clima, agua, residuos y responsabilidad social mientras se habilita la innovación tecnológica sostenible en toda la industria.",
      },
      q4: {
        question:
          "¿Cómo puedo obtener más información sobre los esfuerzos de sostenibilidad de Intel?",
        answer:
          "Puede suscribirse a nuestro boletín de sostenibilidad, leer nuestro Informe Anual de Responsabilidad Corporativa o visitar el sitio web de sostenibilidad de Intel para obtener información detallada sobre nuestras iniciativas ambientales, objetivos y progreso.",
      },
    },
    modal: {
      title: "Nuestro Impacto en Sostenibilidad",
      renewable: {
        title: "99% Renovable",
        desc: "Uso de electricidad renovable global logrado en 2023",
      },
      water: {
        title: "Miles de Millones Restaurados",
        desc: "Galones de agua restaurada a las comunidades locales",
      },
      waste: {
        title: "Cero Residuos",
        desc: "Múltiples instalaciones logrando cero residuos al vertedero",
      },
      emissions: {
        title: "Cero Neto 2040",
        desc: "Comprometidos con cero emisiones netas de gases de efecto invernadero",
      },
      footer:
        "Nuestro compromiso va más allá de la tecnología. Estamos invirtiendo en las personas, las comunidades y el planeta para crear un impacto positivo duradero para las generaciones venideras.",
      close: "Cerrar",
      subscribe: "Suscribirse a Actualizaciones",
    },
    newsletter: {
      title: "Únete a Nuestro Boletín de Sostenibilidad",
      description:
        "Mantente actualizado con las últimas iniciativas de sostenibilidad, innovaciones e informes de impacto ambiental de Intel.",
      form: {
        name: "Nombre Completo",
        email: "Correo Electrónico",
        country: "País",
        interest: "Interés Principal",
        selectCountry: "Selecciona tu país",
        selectInterest: "Selecciona tu interés",
        climate: "Acción Climática",
        water: "Conservación del Agua",
        waste: "Reducción de Residuos",
        energy: "Energía Renovable",
        all: "Todos los Temas de Sostenibilidad",
        privacy:
          "Acepto recibir el boletín de sostenibilidad de Intel y entiendo que puedo darme de baja en cualquier momento.",
        subscribe: "Suscribirse Ahora",
        nameError: "Por favor, proporcione su nombre completo.",
        emailError:
          "Por favor, proporcione una dirección de correo electrónico válida.",
        privacyError: "Debe aceptar recibir el boletín.",
        success:
          "¡Gracias por suscribirse! Revisa tu correo electrónico para confirmar tu suscripción.",
      },
    },
    footer: {
      about: {
        title: "Acerca de Intel Sostenibilidad",
        description:
          "Intel se compromete a crear un futuro más sostenible a través de la innovación, la fabricación responsable y la administración ambiental.",
      },
      quickLinks: {
        title: "Enlaces Rápidos",
        home: "Inicio",
        timeline: "Cronología",
        features: "Características",
        newsletter: "Boletín",
      },
      resources: {
        title: "Recursos",
        sustainability: "Informe de Sostenibilidad",
        climate: "Compromiso Climático",
        innovation: "Historias de Innovación",
        careers: "Carreras",
      },
      legal: {
        title: "Legal",
        privacy: "Política de Privacidad",
        terms: "Términos de Uso",
        cookies: "Política de Cookies",
        contact: "Contáctenos",
      },
      copyright: "Todos los derechos reservados.",
      tagline: "Intel Inside®. Productividad Poderosa Afuera.",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      timeline: "Chronologie",
      features: "Fonctionnalités",
      newsletter: "Bulletin",
    },
    hero: {
      title: "Durabilité à Travers les Âges",
      motto: "Intel Inside®. Productivité Puissante à l'Extérieur.",
      description:
        "Explorez le parcours d'Intel à travers le temps, découvrant comment notre engagement envers l'innovation a façonné un avenir plus durable pour la technologie et notre planète.",
    },
    features: {
      title: "Notre Engagement envers la Durabilité",
      climate: {
        title: "Action Climatique",
        description:
          "Engagés pour des émissions nettes nulles d'ici 2040, en investissant dans les énergies renouvelables et les pratiques de fabrication durables dans toutes les opérations mondiales.",
      },
      water: {
        title: "Conservation de l'Eau",
        description:
          "Mener des efforts de restauration et de conservation de l'eau, garantissant une utilisation responsable de l'eau dans tous les processus et installations de fabrication.",
      },
      circular: {
        title: "Économie Circulaire",
        description:
          "Conduire des initiatives zéro déchet en décharge et promouvoir le recyclage, la réutilisation et la gestion responsable du cycle de vie des produits.",
      },
    },
    timeline: {
      title: "Notre Parcours",
      scrollHint: "← Faites défiler pour explorer la chronologie →",
      cards: {
        1968: {
          title: "Intel Fondée",
          description:
            "Robert Noyce et Gordon Moore renomment la société nouvellement formée NM Electronics en Intel Corporation, posant les bases de décennies d'innovation technologique.",
        },
        1971: {
          title: "Premier Microprocesseur",
          description:
            "Intel présente le 4004, le premier microprocesseur commercial au monde, déclenchant la révolution des microprocesseurs et propulsant l'avenir des dispositifs informatiques.",
        },
        1978: {
          title: "Processeur 8086",
          description:
            "Lancement du processeur 8086, établissant l'architecture x86 qui alimente d'innombrables PC et serveurs à l'ère moderne.",
        },
        1985: {
          title: "Processeur 386",
          description:
            "Intel présente le processeur 386 avec une architecture 32 bits, inaugurant une nouvelle ère de performance et de multitâche pour les ordinateurs personnels.",
        },
        2006: {
          title: "Pic d'Émissions GES",
          description:
            "Cette année marque les émissions annuelles de gaz à effet de serre les plus élevées d'Intel pour les opérations. Au cours des années suivantes, Intel investit massivement dans la réduction chimique, les énergies renouvelables et la fabrication économe en énergie pour inverser cette tendance.",
        },
        2020: {
          title: "Stratégie RISE",
          description:
            "Intel lance sa stratégie RISE (Responsable, Inclusive, Durable, Habilitante) et ses objectifs 2030, visant à stimuler les progrès à l'échelle de l'industrie en matière d'action climatique, de gestion de l'eau et de réduction des déchets.",
        },
        2022: {
          title: "Zéro Net D'ici 2040",
          description:
            "Intel annonce son engagement à atteindre zéro émission nette de gaz à effet de serre (Scope 1 et 2) dans ses opérations mondiales d'ici 2040, s'appuyant sur des années d'initiatives environnementales.",
        },
        2023: {
          title: "Électricité Renouvelable",
          description:
            "L'entreprise atteint 99 % d'utilisation d'électricité renouvelable dans le monde, contribuant à réduire considérablement les émissions de carbone et à progresser vers les objectifs de durabilité à long terme d'Intel.",
        },
        2024: {
          title: "Sommet de la Durabilité",
          description:
            "Intel organise son premier Sommet de la Durabilité, réunissant fournisseurs, responsables gouvernementaux et leaders de l'industrie pour collaborer sur la fabrication durable de semi-conducteurs de nouvelle génération.",
        },
      },
    },
    faq: {
      title: "Questions Fréquemment Posées",
      q1: {
        question: "Quel est l'engagement zéro net d'Intel ?",
        answer:
          "Intel s'engage à atteindre zéro émission nette de gaz à effet de serre dans l'ensemble de nos opérations mondiales d'ici 2040. Cela inclut les émissions de Scope 1 et 2 et reflète notre engagement à lutter contre le changement climatique grâce aux énergies renouvelables, à l'efficacité énergétique et aux procédés de fabrication innovants.",
      },
      q2: {
        question: "Comment Intel préserve-t-elle l'eau ?",
        answer:
          "Intel met en œuvre des programmes avancés de conservation et de restauration de l'eau. Nous investissons dans les bassins versants locaux, utilisons l'eau recyclée dans nos processus de fabrication et avons restauré des milliards de gallons d'eau aux communautés. Notre objectif est d'atteindre une utilisation nette positive de l'eau.",
      },
      q3: {
        question: "Qu'est-ce que la stratégie RISE ?",
        answer:
          "RISE signifie Responsable, Inclusive, Durable et Habilitante. C'est la stratégie intégrée d'Intel lancée en 2020 pour stimuler les progrès en matière de climat, d'eau, de déchets et de responsabilité sociale tout en permettant l'innovation technologique durable dans l'ensemble de l'industrie.",
      },
      q4: {
        question:
          "Comment puis-je en savoir plus sur les efforts de durabilité d'Intel ?",
        answer:
          "Vous pouvez vous abonner à notre newsletter sur la durabilité, lire notre Rapport Annuel de Responsabilité d'Entreprise ou visiter le site Web de durabilité d'Intel pour des informations détaillées sur nos initiatives environnementales, nos objectifs et nos progrès.",
      },
    },
    modal: {
      title: "Notre Impact sur la Durabilité",
      renewable: {
        title: "99% Renouvelable",
        desc: "Utilisation mondiale d'électricité renouvelable atteinte en 2023",
      },
      water: {
        title: "Des Milliards Restaurés",
        desc: "Gallons d'eau restaurée aux communautés locales",
      },
      waste: {
        title: "Zéro Déchet",
        desc: "Plusieurs installations atteignant zéro déchet en décharge",
      },
      emissions: {
        title: "Zéro Net 2040",
        desc: "Engagés à zéro émission nette de gaz à effet de serre",
      },
      footer:
        "Notre engagement va au-delà de la technologie. Nous investissons dans les personnes, les communautés et la planète pour créer un impact positif durable pour les générations à venir.",
      close: "Fermer",
      subscribe: "S'abonner aux Mises à Jour",
    },
    newsletter: {
      title: "Rejoignez Notre Bulletin de Durabilité",
      description:
        "Restez informé des dernières initiatives de durabilité, innovations et rapports d'impact environnemental d'Intel.",
      form: {
        name: "Nom Complet",
        email: "Adresse E-mail",
        country: "Pays",
        interest: "Intérêt Principal",
        selectCountry: "Sélectionnez votre pays",
        selectInterest: "Sélectionnez votre intérêt",
        climate: "Action Climatique",
        water: "Conservation de l'Eau",
        waste: "Réduction des Déchets",
        energy: "Énergie Renouvelable",
        all: "Tous les Sujets de Durabilité",
        privacy:
          "J'accepte de recevoir le bulletin de durabilité d'Intel et je comprends que je peux me désabonner à tout moment.",
        subscribe: "S'abonner Maintenant",
        nameError: "Veuillez fournir votre nom complet.",
        emailError: "Veuillez fournir une adresse e-mail valide.",
        privacyError: "Vous devez accepter de recevoir le bulletin.",
        success:
          "Merci de vous être abonné ! Vérifiez votre e-mail pour confirmer votre abonnement.",
      },
    },
    footer: {
      about: {
        title: "À propos d'Intel Durabilité",
        description:
          "Intel s'engage à créer un avenir plus durable grâce à l'innovation, à la fabrication responsable et à la gestion environnementale.",
      },
      quickLinks: {
        title: "Liens Rapides",
        home: "Accueil",
        timeline: "Chronologie",
        features: "Fonctionnalités",
        newsletter: "Bulletin",
      },
      resources: {
        title: "Ressources",
        sustainability: "Rapport de Durabilité",
        climate: "Engagement Climatique",
        innovation: "Histoires d'Innovation",
        careers: "Carrières",
      },
      legal: {
        title: "Légal",
        privacy: "Politique de Confidentialité",
        terms: "Conditions d'Utilisation",
        cookies: "Politique de Cookies",
        contact: "Nous Contacter",
      },
      copyright: "Tous droits réservés.",
      tagline: "Intel Inside®. Productivité Puissante à l'Extérieur.",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      timeline: "Zeitstrahl",
      features: "Funktionen",
      newsletter: "Newsletter",
    },
    hero: {
      title: "Nachhaltigkeit Durch die Zeiten",
      motto: "Intel Inside®. Leistungsstarke Produktivität Draußen.",
      description:
        "Erkunden Sie Intels Reise durch die Zeit und entdecken Sie, wie unser Engagement für Innovation eine nachhaltigere Zukunft für Technologie und unseren Planeten geschaffen hat.",
    },
    features: {
      title: "Unser Engagement für Nachhaltigkeit",
      climate: {
        title: "Klimaschutz",
        description:
          "Verpflichtet zu Netto-Null-Emissionen bis 2040, Investitionen in erneuerbare Energien und nachhaltige Fertigungspraktiken in allen globalen Betrieben.",
      },
      water: {
        title: "Wasserschutz",
        description:
          "Führend bei Bemühungen zur Wasserwiederherstellung und -erhaltung, Sicherstellung der verantwortungsvollen Wassernutzung in allen Fertigungsprozessen und -anlagen.",
      },
      circular: {
        title: "Kreislaufwirtschaft",
        description:
          "Förderung von Null-Abfall-Deponien und Förderung von Recycling, Wiederverwendung und verantwortungsvoller Produktlebenszyklus-Verwaltung.",
      },
    },
    timeline: {
      title: "Unsere Reise",
      scrollHint: "← Scrollen Sie, um die Zeitleiste zu erkunden →",
      cards: {
        1968: {
          title: "Intel Gegründet",
          description:
            "Robert Noyce und Gordon Moore benennen das neu gegründete Unternehmen NM Electronics in Intel Corporation um und legen damit den Grundstein für Jahrzehnte technologischer Innovation.",
        },
        1971: {
          title: "Erster Mikroprozessor",
          description:
            "Intel stellt den 4004 vor, den ersten kommerziellen Mikroprozessor der Welt, der die Mikroprozessor-Revolution auslöst und die Zukunft der Computergeräte vorantreibt.",
        },
        1978: {
          title: "8086-Prozessor",
          description:
            "Einführung des 8086-Prozessors, der die x86-Architektur etabliert, die unzählige PCs und Server in der modernen Ära antreibt.",
        },
        1985: {
          title: "386-Prozessor",
          description:
            "Intel stellt den 386-Prozessor mit 32-Bit-Architektur vor und leitet eine neue Ära der Leistung und Multitasking für Personal Computer ein.",
        },
        2006: {
          title: "Höchste THG-Emissionen",
          description:
            "Dieses Jahr markiert Intels höchste jährliche Treibhausgasemissionen für Betriebe. In den folgenden Jahren investiert Intel stark in chemische Minderung, erneuerbare Energien und energieeffiziente Fertigung, um diesen Trend umzukehren.",
        },
        2020: {
          title: "RISE-Strategie",
          description:
            "Intel startet seine RISE-Strategie (Verantwortungsvoll, Inklusiv, Nachhaltig, Befähigend) und 2030-Ziele mit dem Ziel, branchenweite Fortschritte bei Klimaschutz, Wasserwirtschaft und Abfallreduzierung voranzutreiben.",
        },
        2022: {
          title: "Netto-Null Bis 2040",
          description:
            "Intel kündigt sein Engagement an, bis 2040 Netto-Null-Treibhausgasemissionen (Scope 1 und 2) in seinen globalen Betrieben zu erreichen, aufbauend auf jahrelangen Umweltinitiativen.",
        },
        2023: {
          title: "Erneuerbare Elektrizität",
          description:
            "Das Unternehmen erreicht weltweit 99 % erneuerbare Elektrizität, was dazu beiträgt, die Kohlenstoffemissionen drastisch zu senken und den Fortschritt in Richtung der langfristigen Nachhaltigkeitsziele von Intel voranzutreiben.",
        },
        2024: {
          title: "Nachhaltigkeitsgipfel",
          description:
            "Intel veranstaltet seinen ersten Nachhaltigkeitsgipfel und vereint Lieferanten, Regierungsbeamte und Branchenführer, um bei der nachhaltigen Halbleiterfertigung der nächsten Generation zusammenzuarbeiten.",
        },
      },
    },
    faq: {
      title: "Häufig Gestellte Fragen",
      q1: {
        question: "Was ist Intels Netto-Null-Verpflichtung?",
        answer:
          "Intel verpflichtet sich, bis 2040 Netto-Null-Treibhausgasemissionen in unseren globalen Betrieben zu erreichen. Dies umfasst Scope 1 und 2 Emissionen und spiegelt unser Engagement wider, den Klimawandel durch erneuerbare Energien, Energieeffizienz und innovative Fertigungsprozesse anzugehen.",
      },
      q2: {
        question: "Wie schützt Intel Wasser?",
        answer:
          "Intel implementiert fortschrittliche Wasserschutz- und Restaurierungsprogramme. Wir investieren in lokale Wassereinzugsgebiete, verwenden recyceltes Wasser in unseren Fertigungsprozessen und haben Milliarden Gallonen Wasser an Gemeinden zurückgegeben. Unser Ziel ist es, eine Netto-positive Wassernutzung zu erreichen.",
      },
      q3: {
        question: "Was ist die RISE-Strategie?",
        answer:
          "RISE steht für Verantwortungsvoll, Inklusiv, Nachhaltig und Befähigend. Es ist Intels integrierte Strategie, die 2020 gestartet wurde, um Fortschritte bei Klima, Wasser, Abfall und sozialer Verantwortung voranzutreiben und gleichzeitig nachhaltige technologische Innovation in der gesamten Branche zu ermöglichen.",
      },
      q4: {
        question:
          "Wie kann ich mehr über Intels Nachhaltigkeitsbemühungen erfahren?",
        answer:
          "Sie können unseren Nachhaltigkeits-Newsletter abonnieren, unseren jährlichen Bericht über Unternehmensverantwortung lesen oder die Nachhaltigkeits-Website von Intel besuchen, um detaillierte Informationen über unsere Umweltinitiativen, Ziele und Fortschritte zu erhalten.",
      },
    },
    modal: {
      title: "Unsere Nachhaltigkeitswirkung",
      renewable: {
        title: "99% Erneuerbar",
        desc: "Globale erneuerbare Elektrizitätsnutzung im Jahr 2023 erreicht",
      },
      water: {
        title: "Milliarden Wiederhergestellt",
        desc: "Gallonen Wasser, die an lokale Gemeinden zurückgegeben wurden",
      },
      waste: {
        title: "Null Abfall",
        desc: "Mehrere Einrichtungen erreichen null Abfall zur Deponie",
      },
      emissions: {
        title: "Netto-Null 2040",
        desc: "Verpflichtet zu Netto-Null-Treibhausgasemissionen",
      },
      footer:
        "Unser Engagement geht über Technologie hinaus. Wir investieren in Menschen, Gemeinschaften und den Planeten, um einen dauerhaften positiven Einfluss für kommende Generationen zu schaffen.",
      close: "Schließen",
      subscribe: "Updates Abonnieren",
    },
    newsletter: {
      title: "Treten Sie unserem Nachhaltigkeits-Newsletter bei",
      description:
        "Bleiben Sie auf dem Laufenden mit Intels neuesten Nachhaltigkeitsinitiativen, Innovationen und Umwelteinflussberichten.",
      form: {
        name: "Vollständiger Name",
        email: "E-Mail-Adresse",
        country: "Land",
        interest: "Hauptinteresse",
        selectCountry: "Wählen Sie Ihr Land",
        selectInterest: "Wählen Sie Ihr Interesse",
        climate: "Klimaschutz",
        water: "Wasserschutz",
        waste: "Abfallreduzierung",
        energy: "Erneuerbare Energie",
        all: "Alle Nachhaltigkeitsthemen",
        privacy:
          "Ich stimme zu, Intels Nachhaltigkeits-Newsletter zu erhalten und verstehe, dass ich mich jederzeit abmelden kann.",
        subscribe: "Jetzt Abonnieren",
        nameError: "Bitte geben Sie Ihren vollständigen Namen an.",
        emailError: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
        privacyError: "Sie müssen zustimmen, den Newsletter zu erhalten.",
        success:
          "Vielen Dank für Ihr Abonnement! Überprüfen Sie Ihre E-Mail, um Ihr Abonnement zu bestätigen.",
      },
    },
    footer: {
      about: {
        title: "Über Intel Nachhaltigkeit",
        description:
          "Intel verpflichtet sich, durch Innovation, verantwortungsvolle Fertigung und Umweltverantwortung eine nachhaltigere Zukunft zu schaffen.",
      },
      quickLinks: {
        title: "Schnellzugriff",
        home: "Startseite",
        timeline: "Zeitstrahl",
        features: "Funktionen",
        newsletter: "Newsletter",
      },
      resources: {
        title: "Ressourcen",
        sustainability: "Nachhaltigkeitsbericht",
        climate: "Klimaverpflichtung",
        innovation: "Innovationsgeschichten",
        careers: "Karrieren",
      },
      legal: {
        title: "Rechtliches",
        privacy: "Datenschutzrichtlinie",
        terms: "Nutzungsbedingungen",
        cookies: "Cookie-Richtlinie",
        contact: "Kontaktieren Sie Uns",
      },
      copyright: "Alle Rechte vorbehalten.",
      tagline: "Intel Inside®. Leistungsstarke Produktivität Draußen.",
    },
  },
  zh: {
    nav: {
      home: "首页",
      timeline: "时间线",
      features: "特性",
      newsletter: "通讯",
    },
    hero: {
      title: "跨越时代的可持续发展",
      motto: "Intel Inside®。外部强大生产力。",
      description:
        "探索英特尔穿越时空的旅程，发现我们对创新的承诺如何为技术和我们的星球塑造了更可持续的未来。",
    },
    features: {
      title: "我们对可持续发展的承诺",
      climate: {
        title: "气候行动",
        description:
          "承诺到2040年实现净零排放，在所有全球业务中投资可再生能源和可持续制造实践。",
      },
      water: {
        title: "水资源保护",
        description:
          "在水资源恢复和保护方面发挥领导作用，确保在所有制造流程和设施中负责任地使用水资源。",
      },
      circular: {
        title: "循环经济",
        description:
          "推动零废物填埋计划，促进回收、再利用和负责任的产品生命周期管理。",
      },
    },
    timeline: {
      title: "我们的旅程",
      scrollHint: "← 滚动以探索时间轴 →",
      cards: {
        1968: {
          title: "英特尔成立",
          description:
            "罗伯特·诺伊斯和戈登·摩尔将新成立的公司NM Electronics更名为英特尔公司，为数十年的技术创新奠定了基础。",
        },
        1971: {
          title: "首个微处理器",
          description:
            "英特尔推出4004，世界上第一个商用微处理器，点燃了微处理器革命，推动了计算设备的未来。",
        },
        1978: {
          title: "8086处理器",
          description:
            "推出8086处理器，建立了驱动现代时代无数个人电脑和服务器的x86架构。",
        },
        1985: {
          title: "386处理器",
          description:
            "英特尔推出具有32位架构的386处理器，开启了个人计算机性能和多任务处理的新时代。",
        },
        2006: {
          title: "温室气体排放峰值",
          description:
            "这一年标志着英特尔运营的年度温室气体排放量最高。在随后的几年中，英特尔大力投资于化学减排、可再生能源和节能制造，以扭转这一趋势。",
        },
        2020: {
          title: "RISE战略",
          description:
            "英特尔推出其RISE（负责任、包容性、可持续、赋能）战略和2030目标，旨在推动全行业在气候行动、水资源管理和废物减少方面的进展。",
        },
        2022: {
          title: "2040年净零排放",
          description:
            "英特尔宣布承诺到2040年在其全球运营中实现温室气体净零排放（范围1和2），这是基于多年的环境倡议。",
        },
        2023: {
          title: "可再生电力",
          description:
            "公司在全球实现99%的可再生电力使用，有助于大幅降低碳排放，并推动英特尔长期可持续发展目标的进展。",
        },
        2024: {
          title: "可持续发展峰会",
          description:
            "英特尔举办首届可持续发展峰会，汇集供应商、政府官员和行业领袖，共同致力于下一代可持续半导体制造。",
        },
      },
    },
    faq: {
      title: "常见问题",
      q1: {
        question: "英特尔的净零承诺是什么？",
        answer:
          "英特尔承诺到2040年在我们的全球运营中实现温室气体净零排放。这包括范围1和2的排放，反映了我们通过可再生能源、能源效率和创新制造流程应对气候变化的决心。",
      },
      q2: {
        question: "英特尔如何节约用水？",
        answer:
          "英特尔实施先进的水资源保护和恢复计划。我们投资于当地流域，在制造过程中使用回收水，并已向社区恢复数十亿加仑的水。我们的目标是实现净正水使用。",
      },
      q3: {
        question: "什么是RISE战略？",
        answer:
          "RISE代表负责任、包容性、可持续和赋能。这是英特尔于2020年推出的综合战略，旨在推动气候、水资源、废物和社会责任方面的进展，同时在整个行业实现可持续技术创新。",
      },
      q4: {
        question: "我如何了解更多关于英特尔可持续发展工作的信息？",
        answer:
          "您可以订阅我们的可持续发展通讯，阅读我们的年度企业责任报告，或访问英特尔可持续发展网站，获取有关我们环境倡议、目标和进展的详细信息。",
      },
    },
    modal: {
      title: "我们的可持续发展影响",
      renewable: {
        title: "99%可再生",
        desc: "2023年实现的全球可再生电力使用",
      },
      water: {
        title: "数十亿已恢复",
        desc: "恢复到当地社区的加仑水",
      },
      waste: {
        title: "零废物",
        desc: "多个设施实现零废物填埋",
      },
      emissions: {
        title: "净零2040",
        desc: "承诺实现温室气体净零排放",
      },
      footer:
        "我们的承诺超越了技术。我们正在投资于人类、社区和地球，为后代创造持久的积极影响。",
      close: "关闭",
      subscribe: "订阅更新",
    },
    newsletter: {
      title: "加入我们的可持续发展通讯",
      description: "了解英特尔最新的可持续发展倡议、创新和环境影响报告。",
      form: {
        name: "全名",
        email: "电子邮件地址",
        country: "国家",
        interest: "主要兴趣",
        selectCountry: "选择您的国家",
        selectInterest: "选择您的兴趣",
        climate: "气候行动",
        water: "水资源保护",
        waste: "废物减少",
        energy: "可再生能源",
        all: "所有可持续发展主题",
        privacy: "我同意接收英特尔的可持续发展通讯，并了解我可以随时取消订阅。",
        subscribe: "立即订阅",
        nameError: "请提供您的全名。",
        emailError: "请提供有效的电子邮件地址。",
        privacyError: "您必须同意接收通讯。",
        success: "感谢您的订阅！检查您的电子邮件以确认您的订阅。",
      },
    },
    footer: {
      about: {
        title: "关于英特尔可持续发展",
        description:
          "英特尔致力于通过创新、负责任的制造和环境管理创造更可持续的未来。",
      },
      quickLinks: {
        title: "快速链接",
        home: "首页",
        timeline: "时间线",
        features: "特性",
        newsletter: "通讯",
      },
      resources: {
        title: "资源",
        sustainability: "可持续发展报告",
        climate: "气候承诺",
        innovation: "创新故事",
        careers: "职业",
      },
      legal: {
        title: "法律",
        privacy: "隐私政策",
        terms: "使用条款",
        cookies: "Cookie政策",
        contact: "联系我们",
      },
      copyright: "版权所有。",
      tagline: "Intel Inside®。外部强大生产力。",
    },
  },
};

// RTL languages list
const rtlLanguages = ["ar"];

// Get nested translation value
function getNestedValue(obj, path) {
  return path.split(".").reduce((current, key) => current?.[key], obj);
}

// Update all elements with i18n attributes
function updateContent(lang) {
  const langData = translations[lang] || translations.en;
  const elements = document.querySelectorAll("[data-i18n]");

  elements.forEach((element) => {
    const key = element.getAttribute("data-i18n");
    const translation = getNestedValue(langData, key);

    if (translation) {
      element.textContent = translation;
    }
  });

  // Update timeline cards
  const timelineCards = document.querySelectorAll(".timeline-card");
  timelineCards.forEach((card) => {
    const yearElement = card.querySelector(".card-year");
    const titleElement = card.querySelector(".card-title");
    const descriptionElement = card.querySelector(".card-description");

    if (yearElement && titleElement && descriptionElement) {
      const year = yearElement.textContent.trim();
      const cardData = langData.timeline?.cards?.[year];

      if (cardData) {
        titleElement.textContent = cardData.title;
        descriptionElement.textContent = cardData.description;
      }
    }
  });

  // Update HTML lang and dir attributes
  const html = document.documentElement;
  html.setAttribute("lang", lang);

  if (rtlLanguages.includes(lang)) {
    html.setAttribute("dir", "rtl");
    document.body.style.direction = "rtl";
  } else {
    html.setAttribute("dir", "ltr");
    document.body.style.direction = "ltr";
  }

  // Save preference
  localStorage.setItem("preferredLanguage", lang);
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  // Set current year
  const yearElement = document.getElementById("currentYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Get saved language or default to English
  const savedLang = localStorage.getItem("preferredLanguage") || "en";
  const languageSelect = document.getElementById("languageSelect");

  if (languageSelect) {
    languageSelect.value = savedLang;
    updateContent(savedLang);

    // Listen for language changes
    languageSelect.addEventListener("change", (e) => {
      updateContent(e.target.value);
    });
  }

  // Newsletter form validation and submission
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();

      if (newsletterForm.checkValidity()) {
        // Show success message
        const successMessage = document.getElementById("successMessage");
        successMessage.classList.remove("d-none");

        // Reset form
        newsletterForm.reset();
        newsletterForm.classList.remove("was-validated");

        // Hide success message after 5 seconds
        setTimeout(() => {
          successMessage.classList.add("d-none");
        }, 5000);
      } else {
        newsletterForm.classList.add("was-validated");
      }
    });
  }

  // Auto-detect language changes (e.g., from Google Translate) and apply RTL
  const languageObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === "attributes" && mutation.attributeName === "lang") {
        const newLang = document.documentElement.lang;
        const direction = detectLanguageDirection(newLang);

        // Apply RTL/LTR direction
        if (direction === "rtl") {
          document.documentElement.setAttribute("dir", "rtl");
          document.body.style.direction = "rtl";
          console.log(`Auto-detected RTL language: ${newLang}`);
        } else {
          document.documentElement.setAttribute("dir", "ltr");
          document.body.style.direction = "ltr";
          console.log(`Auto-detected LTR language: ${newLang}`);
        }
      }
    });
  });

  // Start observing language changes
  languageObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });

  // Function to detect if a language is RTL
  function detectLanguageDirection(lang) {
    // RTL languages list
    const rtlLanguages = [
      "ar",
      "he",
      "fa",
      "ur",
      "yi",
      "arc",
      "dv",
      "ha",
      "khw",
      "ks",
      "ku",
      "ps",
      "sd",
      "ug",
    ];

    // Check if language code starts with any RTL language
    const langCode = lang.toLowerCase().split("-")[0];
    return rtlLanguages.includes(langCode) ? "rtl" : "ltr";
  }

  // Also observe class changes (some translators add classes)
  const classObserver = new MutationObserver(() => {
    const translatedClass =
      document.documentElement.classList.contains("translated-rtl") ||
      document.documentElement.classList.contains("translated-ltr");
    if (translatedClass) {
      const lang = document.documentElement.lang;
      const direction = detectLanguageDirection(lang);
      if (
        direction === "rtl" &&
        document.documentElement.getAttribute("dir") !== "rtl"
      ) {
        document.documentElement.setAttribute("dir", "rtl");
        document.body.style.direction = "rtl";
      }
    }
  });

  classObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
});
