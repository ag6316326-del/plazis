(function () {
  const OF = (window.OF = window.OF || {});

  OF.services = [
    {
      id: "personal",
      title: "Asesoría financiera personal",
      text: "Orientación para organizar las finanzas personales, revisar objetivos y ordenar una planificación a partir de la información que aporta cada persona. El servicio ayuda a distinguir ingresos, gastos, deudas y metas. No consiste en administrar dinero de terceros ni en ejecutar operaciones por cuenta del interesado.",
      benefits: [
        "Una lectura ordenada de la situación descrita por la persona.",
        "Objetivos expresados de forma concreta y revisable.",
        "Alternativas explicadas dentro del alcance del servicio.",
        "Criterios para separar información de una promesa de resultado."
      ],
      audience: "Personas adultas que buscan orientación para organizar su economía personal o familiar."
    },
    {
      id: "planificacion",
      title: "Planificación financiera",
      text: "Acompañamiento para estructurar objetivos económicos y evaluar alternativas de planificación. Se trabaja con plazos, prioridades y restricciones reales informadas por el cliente. La planificación no anticipa un resultado económico ni sustituye el criterio de la persona al decidir.",
      benefits: [
        "Objetivos ordenados por plazo e importancia.",
        "Una visión de conjunto de los recursos y compromisos descritos.",
        "Alternativas comparadas con sus límites y condiciones.",
        "Un punto de partida para el seguimiento que se acuerde."
      ],
      audience: "Personas y grupos familiares que quieren estructurar metas económicas con información clara."
    },
    {
      id: "inversiones",
      title: "Orientación sobre inversiones",
      text: "Información general para comprender alternativas de inversión, sus características y sus riesgos. El contenido es educativo. No es, por sí solo, una recomendación personalizada de inversión, una orden de compra o venta, ni una oferta de productos financieros. Toda inversión puede implicar pérdidas.",
      benefits: [
        "Conceptos básicos explicados en lenguaje claro.",
        "Atención a la relación entre plazo, liquidez y riesgo.",
        "Límites expresos: no se promete rentabilidad.",
        "Referencia a la necesidad de contrastar cada decisión con la situación particular."
      ],
      audience: "Personas que desean comprender mejor las alternativas de inversión antes de decidir por su cuenta."
    },
    {
      id: "empresas",
      title: "Asesoría financiera empresarial",
      text: "Orientación para empresas que buscan ordenar sus finanzas, evaluar necesidades y mejorar su planificación económica. El servicio no sustituye la contabilidad, la auditoría, la representación fiscal ni la gestión bancaria, salvo que esa facultad se confirme documentalmente y se publique en este sitio.",
      benefits: [
        "Orden de la información financiera que aporta la empresa.",
        "Identificación de necesidades de planificación.",
        "Conversación clara sobre el alcance y lo que el servicio no cubre.",
        "Acompañamiento según lo que se acuerde por escrito."
      ],
      audience: "Empresas y organizaciones que necesitan orientación para su planificación económica."
    },
    {
      id: "jubilados",
      title: "Orientación para jubilados y pensionados",
      text: "Acompañamiento para comprender opciones de planificación durante la etapa de jubilación o pensión. No implica tramitar prestaciones, administrar fondos de pensión ni representar a la persona ante un organismo público, salvo que esa gestión esté confirmada y publicada.",
      benefits: [
        "Explicación de alternativas de organización del ingreso.",
        "Atención a gastos, reservas y horizonte de tiempo.",
        "Lenguaje claro, sin presión comercial.",
        "Respeto por la decisión final de la persona."
      ],
      audience: "Jubilados, pensionados y personas que se preparan para esa etapa."
    },
    {
      id: "educacion",
      title: "Educación financiera",
      text: "Contenido y orientación para mejorar el conocimiento sobre ahorro, presupuesto, planificación, riesgos e inversiones. La finalidad es formativa. Participar no otorga una certificación oficial ni autoriza a realizar actividades financieras reguladas.",
      benefits: [
        "Conceptos útiles para la vida cotidiana y la empresa.",
        "Ejemplos explicativos, sin cifras de resultados ajenos.",
        "Espacio para preguntas dentro del alcance educativo.",
        "Material comprensible, sin promesa de ganancia."
      ],
      audience: "Personas y equipos que quieren fortalecer su comprensión financiera."
    }
  ];

  OF.steps = [
    ["Primer contacto", "La persona o la empresa presenta su necesidad por los canales publicados. En este sitio, el canal previsto es el formulario de contacto, que solo transmite el mensaje cuando existe un sistema de recepción configurado."],
    ["Conocimiento del cliente", "Se identifican objetivos, plazos y circunstancias con la información que el interesado decide compartir. No se pide más información de la necesaria para orientar."],
    ["Análisis", "Se estudia la información proporcionada. El análisis depende de la calidad y la veracidad de esos datos y no incluye investigación oculta ni acceso a cuentas."],
    ["Orientación", "Se presentan alternativas y observaciones dentro del alcance del servicio. La decisión permanece en el cliente. No se garantiza un resultado económico."],
    ["Seguimiento", "Se facilita el acompañamiento que se haya acordado. La frecuencia y el medio se definen de forma previa y comprensible."]
  ];

  OF.reasons = [
    ["Atención personalizada", "Cada conversación parte de la situación concreta que la persona o la empresa describe, no de un paquete idéntico para todos."],
    ["Comunicación clara", "Los conceptos se explican en español llano, con los límites del servicio a la vista."],
    ["Enfoque en los objetivos del cliente", "La orientación se ordena alrededor de metas informadas por el propio interesado."],
    ["Transparencia en la información", "No se publican cifras, premios ni resultados que la empresa no haya confirmado."],
    ["Confidencialidad", "La información personal se usa para la finalidad indicada y se trata conforme a la política de privacidad."],
    ["Compromiso profesional", "El trabajo se mantiene dentro de las actividades que la empresa esté legalmente habilitada para realizar."]
  ];

  OF.values = [
    ["Transparencia", "Decir con claridad qué se ofrece, qué no se ofrece y qué información falta por confirmar."],
    ["Responsabilidad", "Evitar promesas de rentabilidad y recordar que las decisiones tienen consecuencias económicas."],
    ["Integridad", "No atribuir licencias, clientes ni reconocimientos que no consten."],
    ["Profesionalismo", "Preparar cada orientación con método y con lenguaje preciso."],
    ["Confidencialidad", "Resguardar la información personal y no usarla para fines distintos de los informados."],
    ["Compromiso", "Acompañar dentro de lo acordado y explicar cualquier límite a tiempo."],
    ["Educación financiera", "Facilitar comprensión, no dependencia de una promesa."],
    ["Orientación al cliente", "Escuchar el objetivo de la persona antes de hablar de alternativas."]
  ];

  OF.defaultHistory = (company, country) =>
    `${company} es una empresa de orientación, asesoría, planificación y educación financiera que opera en ${country}. Este texto presenta el sentido de su trabajo. No incluye fecha de fundación, nombres de fundadores ni años de experiencia, porque esos datos solo deben publicarse cuando la empresa los confirme.\n\nLa trayectoria se entiende aquí como la consolidación de un método: escuchar la necesidad, ordenar la información aportada, explicar alternativas dentro del alcance del servicio y acompañar el seguimiento acordado.\n\nCuando la empresa disponga de hitos verificables, puede incorporarlos desde la configuración del sitio. Hasta entonces, esta presentación permanece institucional y general.`;

  OF.defaultMission = (company, country) =>
    `Brindar orientación financiera responsable, facilitar el acceso a información clara y acompañar a personas y empresas en ${country} en la planificación de sus objetivos económicos. ${company} entiende ese acompañamiento como un servicio de criterio y explicación, no como una promesa de resultados.`;

  OF.defaultVision = (company, country) =>
    `Consolidar a ${company} como una empresa reconocida en ${country} por su profesionalismo, transparencia, compromiso y calidad en la orientación financiera. El reconocimiento, si llega, deberá apoyarse en la conducta observable de la empresa y no en afirmaciones publicadas sin respaldo.`;

  OF.defaultFaqs = (company, country) => [
    {
      id: "servicios",
      q: "¿Qué servicios ofrece la empresa?",
      a: `${company} ofrece asesoría financiera personal, planificación financiera, orientación general sobre inversiones, asesoría financiera empresarial, orientación para jubilados y pensionados, y educación financiera. El sitio no afirma que la empresa administre fondos, ejecute inversiones, comercialice productos financieros o preste servicios regulados.`
    },
    {
      id: "destinatarios",
      q: "¿A quiénes están dirigidos los servicios?",
      a: `A personas, empresas, inversionistas y jubilados o pensionados que buscan orientación en ${country}. La prestación efectiva depende del alcance que la empresa esté legalmente habilitada para cubrir y de lo que se acuerde en cada caso.`
    },
    {
      id: "solicitar",
      q: "¿Cómo puedo solicitar una asesoría?",
      a: "Mediante el formulario de contacto. El formulario comprueba los datos en este navegador. El mensaje solo se transmite si la empresa configuró un canal real de recepción. Mientras ese canal no exista, el sitio lo indica y no presenta el envío como realizado."
    },
    {
      id: "costo",
      q: "¿La primera consulta tiene algún costo?",
      a: `${company} no publica en este sitio una tarifa ni afirma que la primera consulta sea gratuita. Cualquier condición comercial debe informarse con claridad antes de iniciar el servicio. Hasta entonces, no debe asumirse un precio ni una gratuidad.`
    },
    {
      id: "jubilados",
      q: "¿Puedo recibir orientación si soy jubilado?",
      a: "Sí. Existe un servicio de orientación para jubilados y pensionados, limitado a la planificación y a la educación financiera. No implica, por esta sola publicación, el trámite de prestaciones ni la administración de fondos."
    },
    {
      id: "empresas",
      q: "¿Ofrecen orientación para empresas?",
      a: "Sí. La asesoría empresarial se orienta a organizar información financiera y mejorar la planificación. No sustituye, por sí misma, servicios contables, de auditoría o bancarios."
    },
    {
      id: "rentabilidad",
      q: "¿La empresa garantiza rentabilidad en las inversiones?",
      a: "No. Las inversiones pueden implicar pérdidas. Este sitio no garantiza rentabilidad, intereses ni ningún resultado económico."
    },
    {
      id: "datos",
      q: "¿Cómo se protege mi información personal?",
      a: "La información se recoge para las finalidades descritas en la Política de Privacidad, se limita a lo necesario y no se publica en el sitio. Los derechos de acceso, actualización y corrección se ejercen por los canales indicados en esa política. No se afirma una certificación de seguridad que no haya sido confirmada."
    },
    {
      id: "paises",
      q: "¿En qué países presta servicios la empresa?",
      a: `La información publicada indica que ${company} opera en ${country}. Este sitio no confirma la prestación en otros países. Si usted reside fuera de ${country}, la disponibilidad debe consultarse y solo podrá ofrecerse cuando corresponda conforme a la normativa aplicable.`
    }
  ];
})();
