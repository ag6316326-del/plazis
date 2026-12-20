(function () {
  const OF = (window.OF = window.OF || {});

  function regimeText(country) {
    const key = OF.lawKey(country.code);
    const name = country.name;
    if (key === "ve") {
      return `${name} no cuenta, en el texto de esta política, con una ley única equivalente al reglamento europeo de protección de datos. El marco de referencia utilizado es la Constitución de la República Bolivariana de Venezuela, en particular el artículo 28, sobre el acceso a la información y a los datos personales, y el artículo 60, sobre la protección de la vida privada, la intimidad y la confidencialidad. También se consideran los principios aplicables a los mensajes de datos y a la relación con las personas consumidoras. Este encuadre debe ser validado por un asesor jurídico antes de su publicación definitiva.`;
    }
    if (key === "eu") {
      const extra = country.code === "ES"
        ? " En España se considera, además, la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales. La autoridad de control de referencia es la Agencia Española de Protección de Datos."
        : " La autoridad de control es la que resulte competente en el país.";
      return `Cuando el tratamiento se rija por el Espacio Económico Europeo, la referencia principal es el Reglamento (UE) 2016/679 (RGPD) o la norma equivalente aplicable en ${name}.${extra}`;
    }
    const map = {
      uk: `En el Reino Unido se toma como referencia el UK GDPR y la Data Protection Act 2018. La autoridad de control de referencia es la Information Commissioner's Office.`,
      mx: "En México se toma como referencia la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y los derechos ARCO. La autoridad competente debe confirmarse al momento de publicar.",
      co: "En Colombia se toma como referencia la Ley 1581 de 2012 y el Decreto 1377 de 2013. La autoridad de referencia en habeas data es la Superintendencia de Industria y Comercio.",
      ar: "En Argentina se toma como referencia la Ley 25.326 de Protección de Datos Personales. La autoridad de referencia es la Agencia de Acceso a la Información Pública. El número de inscripción de una base de datos, si fuera exigible, queda pendiente hasta que la empresa lo confirme.",
      cl: "En Chile se toma como referencia la normativa vigente sobre protección de la vida privada, incluida la Ley 19.628, sin perjuicio de las normas que entren en vigor con posterioridad. La autoridad competente debe confirmarse antes de la publicación definitiva.",
      pe: "En el Perú se toma como referencia la Ley 29733, Ley de Protección de Datos Personales, y su reglamento.",
      br: "En Brasil se toma como referencia la Lei Geral de Proteção de Dados (Ley 13.709/2018). El sitio permanece en español.",
      uy: "En Uruguay se toma como referencia la Ley 18.331.",
      ec: "En Ecuador se toma como referencia la Ley Orgánica de Protección de Datos Personales.",
      cr: "En Costa Rica se toma como referencia la Ley 8968.",
      pa: "En Panamá se toma como referencia la Ley 81 de 2019 sobre protección de datos personales.",
      do: "En República Dominicana se toma como referencia la Ley 172-13.",
      us: "En Estados Unidos la protección de datos es sectorial y puede variar según el estado. Esta política aplica principios de limitación, información y seguridad, y debe revisarse con la norma que corresponda al caso.",
      ca: "En Canadá se toma como referencia la Ley de Protección de Datos Personales y Documentos Electrónicos (PIPEDA), sin perjuicio de la norma provincial aplicable.",
      ch: "En Suiza se toma como referencia la Ley Federal de Protección de Datos.",
      au: "En Australia se toma como referencia la Privacy Act 1988 y los Principios Australianos de Privacidad.",
      nz: "En Nueva Zelanda se toma como referencia la Privacy Act 2020.",
      jp: "En Japón se toma como referencia la Ley de Protección de Información Personal (APPI)."
    };
    return map[key] || `El tratamiento se orienta por la normativa de protección de datos personales vigente en ${name} y por los principios de licitud, finalidad, proporcionalidad, seguridad y confidencialidad. El encuadre debe validarse con un asesor jurídico local.`;
  }

  function rightsText(country) {
    if (OF.lawKey(country.code) === "ve") {
      return "Conforme al marco constitucional venezolano de referencia, usted puede solicitar acceso a sus datos, conocer la finalidad de su uso y pedir la actualización, rectificación o supresión de datos inexactos o que afecten sus derechos de forma ilegítima. También puede retirar una autorización que haya otorgado, cuando el tratamiento se base en ella, sin que ello impida un tratamiento que tenga otra base legítima.";
    }
    if (OF.lawKey(country.code) === "eu" || OF.lawKey(country.code) === "uk") {
      return "Puede solicitar acceso, rectificación, supresión, limitación, oposición y, cuando corresponda, portabilidad. Puede retirar el consentimiento y presentar una reclamación ante la autoridad de control competente. El derecho de supresión no es absoluto cuando exista un deber legal de conservación.";
    }
    return "Puede solicitar acceso, actualización, rectificación y, cuando la norma aplicable lo permita, supresión u oposición. También puede retirar un consentimiento previamente otorgado. La respuesta dependerá de la normativa de " + country.name + " y de los deberes legales de conservación.";
  }

  OF.privacyHtml = function (ctx) {
    const c = ctx.company;
    const country = ctx.country;
    const L = ctx.legal;
    return `
      <p class="nota-legal">Documento adaptado a ${OF.e(country.name)}. Los datos de identificación que no fueron proporcionados aparecen como campos pendientes. No se han inventado razón social, identificación fiscal, domicilio ni representante.</p>
      <h2>Responsable del tratamiento</h2>
      <p>El responsable del tratamiento de los datos recogidos a través de este sitio es ${OF.e(c)}, que opera en ${OF.e(country.name)}.</p>
      <ul class="plain-list">
        <li>Razón social: ${OF.pending(L.legalName, "razón social")}</li>
        <li>${OF.e(OF.taxLabel(country.code))}: ${OF.pending(L.taxId, OF.taxLabel(country.code))}</li>
        <li>Domicilio: ${OF.pending(L.address, "domicilio")}</li>
        <li>Representante: ${OF.pending(L.representative, "representante legal")}</li>
        <li>Correo de privacidad: ${OF.pending(L.privacyEmail, "correo de privacidad")}</li>
      </ul>
      <h2>Normativa de referencia</h2>
      <p>${regimeText(country)}</p>
      <h2>Información personal recopilada</h2>
      <p>A través del formulario de contacto pueden recogerse nombre, correo electrónico, teléfono si usted lo indica, país, tipo de servicio de interés y el mensaje. También se registra si aceptó esta política y los términos, y si autorizó comunicaciones comerciales. La casilla comercial es opcional.</p>
      <p>Además, el navegador puede conservar la decisión sobre cookies y, en el equipo de quien configura el sitio, el nombre de la empresa y el país de operación. Esa conservación es necesaria para recordar la elección solicitada.</p>
      <h2>Finalidades del tratamiento</h2>
      <ul class="plain-list">
        <li>Atender la solicitud de información.</li>
        <li>Mantener el contacto relacionado con esa solicitud.</li>
        <li>Enviar comunicaciones comerciales solo si usted marcó la casilla correspondiente.</li>
        <li>Proteger el sitio frente a envíos automatizados.</li>
        <li>Recordar las preferencias de cookies que usted elija.</li>
      </ul>
      <h2>Uso de la información</h2>
      <p>${OF.e(c)} utiliza los datos para las finalidades anteriores. No se venden. No se usan para crear un perfil crediticio ni para decidir el acceso a un producto financiero. El sitio no está preparado para recibir números de cuenta, claves ni documentos de identidad; no los escriba en el formulario.</p>
      <h2>Conservación</h2>
      <p>Los datos de una solicitud se conservan durante el tiempo necesario para responderla y para atender deberes legales de documentación, si existen. El plazo concreto queda pendiente de la política interna de la empresa: <span class="pendiente">Pendiente de completar: plazo de conservación</span>. La preferencia de cookies permanece en el navegador hasta que usted la modifique o borre los datos del sitio.</p>
      <h2>Protección de la información</h2>
      <p>El sitio aplica validación de los formularios, limita los campos a lo necesario y no muestra credenciales. Al publicarse, debe servirse mediante HTTPS. No se afirma una certificación de seguridad, una auditoría o un sello que no haya sido confirmado. Quien administre el canal de recepción debe restringir el acceso a los mensajes y evitar almacenarlos en lugares sin control.</p>
      <h2>Derechos de las personas</h2>
      <p>${rightsText(country)}</p>
      <h2>Comunicación con terceros</h2>
      <p>Los datos se comunican a terceros solo cuando sea necesario para operar el canal de recepción que la empresa configure, cuando usted lo autorice o cuando una autoridad competente lo exija. No hay un encargado publicado en este momento: ${OF.pending(L.processor, "encargado del tratamiento, si existe")}.</p>
      <h2>Transferencias internacionales</h2>
      <p>Si un canal de recepción o un proveedor estuviera fuera de ${OF.e(country.name)}, la transferencia deberá apoyarse en un mecanismo admitido por la normativa aplicable. Hoy el sitio no declara una transferencia internacional concreta. Si se incorpora, debe describirse en esta política antes de activarla.</p>
      <h2>Cookies</h2>
      <p>Las cookies necesarias recuerdan la decisión de consentimiento y permiten que el sitio conserve la configuración esencial. Las de preferencias, analíticas y publicidad permanecen inactivas hasta que usted las acepte. En este momento el sitio no instala cookies analíticas ni publicitarias de terceros. Puede cambiar su decisión en «Configuración de cookies», disponible en el pie de página.</p>
      <h2>Canales para ejercer derechos</h2>
      <p>Escriba al correo de privacidad indicado arriba. Si ese correo sigue pendiente, la empresa debe habilitarlo antes de tratar datos de forma habitual. También puede usar el formulario de contacto para anunciar que desea ejercer un derecho; esa vía solo entrega el mensaje cuando el canal de recepción está configurado.</p>
      <h2>Actualizaciones</h2>
      <p>Esta política puede actualizarse para reflejar cambios del sitio o de la normativa de ${OF.e(country.name)}. La versión visible en esta página es la vigente. La fecha de revisión editorial de esta versión es el 19 de noviembre de 2026.</p>`;
  };

  OF.termsHtml = function (ctx) {
    const c = ctx.company;
    const country = ctx.country;
    const L = ctx.legal;
    return `
      <p class="nota-legal">Texto adaptado a ${OF.e(country.name)}. Requiere validación jurídica antes de considerarse definitivo. Los datos no confirmados permanecen identificados.</p>
      <h2>Información general del sitio</h2>
      <p>Este sitio presenta a ${OF.e(c)}, empresa que opera en ${OF.e(country.name)}, y describe servicios de orientación, asesoría, planificación y educación financiera. No es una banca en línea, no muestra saldos y no procesa pagos ni transferencias.</p>
      <h2>Aceptación de los términos</h2>
      <p>Al usar el sitio usted conoce estos términos. Enviar el formulario exige aceptar, además, la Política de Privacidad. La casilla de comunicaciones comerciales es independiente y no es necesaria para solicitar información.</p>
      <h2>Uso permitido</h2>
      <p>Puede consultar las páginas, compartir sus enlaces y enviar una solicitud veraz. No está permitido usar el sitio para introducir código dañino, intentar acceder a zonas no públicas, suplantar a otra persona ni extraer información de forma masiva y automatizada.</p>
      <h2>Responsabilidades de quien usa el sitio</h2>
      <p>Usted responde por la exactitud de los datos que envía y por no incluir información de terceros sin una base para hacerlo. No envíe contraseñas, números completos de tarjetas ni claves de banca.</p>
      <h2>Propiedad intelectual</h2>
      <p>Los textos originales de este sitio, su diseño y su marca verbal ${OF.e(c)} se usan para presentar a la empresa. Las fotografías son ilustrativas y no documentan una sede, un equipo ni un cliente reales. No copie el sitio para presentarlo como propio.</p>
      <h2>Limitación de responsabilidad</h2>
      <p>La información tiene carácter general. ${OF.e(c)} no responde por decisiones económicas tomadas únicamente con base en estas páginas, ni por interrupciones, errores de terceros o un canal de contacto todavía no configurado. Nada en estos términos excluye una responsabilidad que la ley de ${OF.e(country.name)} impida excluir.</p>
      <h2>Disponibilidad</h2>
      <p>Se procura que el sitio esté disponible, sin garantizar un acceso ininterrumpido. Puede suspenderse por mantenimiento o por una causa técnica.</p>
      <h2>Enlaces a terceros</h2>
      <p>Si en el futuro se incluyen enlaces externos, cada destino tendrá sus propias condiciones. Un enlace no implica respaldo ni relación societaria.</p>
      <h2>Modificaciones</h2>
      <p>Los términos pueden actualizarse. La versión publicada en esta página sustituye a la anterior desde el momento en que se muestra.</p>
      <h2>Legislación aplicable</h2>
      <p>Estos términos se interpretan conforme a las leyes de ${OF.e(country.name)}. Para las controversias son competentes los tribunales de ${OF.e(country.name)} que correspondan según la norma aplicable, sin perjuicio de un fuero que la ley reconozca a la persona consumidora. No se designa una ciudad porque la empresa no ha informado un domicilio.</p>
      <h2>Contacto legal</h2>
      <ul class="plain-list">
        <li>Razón social: ${OF.pending(L.legalName, "razón social")}</li>
        <li>${OF.e(OF.taxLabel(country.code))}: ${OF.pending(L.taxId, OF.taxLabel(country.code))}</li>
        <li>Domicilio: ${OF.pending(L.address, "domicilio")}</li>
        <li>Correo legal: ${OF.pending(L.legalEmail, "correo para asuntos legales")}</li>
      </ul>`;
  };

  OF.noticeHtml = function (ctx) {
    const c = ctx.company;
    const country = ctx.country;
    const L = ctx.legal;
    const auth = String(L.authorization || "").trim();
    const authBlock = auth
      ? `<p>Dato incorporado por la empresa, sujeto a verificación documental: ${OF.e(auth)}</p>`
      : `<p>En este sitio no consta una licencia, autorización, registro ni supervisión de una autoridad financiera o del mercado de valores. Mientras ese dato no sea incorporado y pueda verificarse, ${OF.e(c)} no se presenta como banco, casa de bolsa, aseguradora ni intermediario autorizado.</p>`;
    return `
      <p class="nota-legal">Aviso adaptado a ${OF.e(country.name)}. No atribuye autorizaciones que no hayan sido confirmadas.</p>
      <h2>Finalidad informativa y educativa</h2>
      <p>Los contenidos de ${OF.e(c)} se publican con fines informativos y educativos. Describen servicios de orientación, planificación y educación financiera en ${OF.e(country.name)}.</p>
      <h2>No es una recomendación personalizada por el solo hecho de estar publicada</h2>
      <p>El contenido del sitio no constituye, por sí mismo, una recomendación personalizada de inversión, una oferta, una solicitud de oferta ni un consejo que considere la situación completa de quien lee. Una orientación personalizada, cuando exista, requiere un encargo definido y la información que la persona aporte.</p>
      <h2>Decisiones y circunstancias particulares</h2>
      <p>Toda decisión financiera debe considerar los ingresos, deudas, plazos, cargas familiares, conocimientos y demás circunstancias de quien decide. Esa valoración corresponde al interesado. ${OF.e(c)} no la reemplaza.</p>
      <h2>Riesgo de pérdida</h2>
      <p>Las inversiones y otras decisiones económicas pueden implicar riesgos y pérdidas, incluida la pérdida del capital. Resultados pasados, si algún día se publicaran con soporte verificable, no anticipan resultados futuros.</p>
      <h2>Sin garantía de rentabilidad</h2>
      <p>No se garantiza rentabilidad, intereses, preservación del capital ni ningún resultado económico. Cualquier mensaje en sentido contrario carece de validez.</p>
      <h2>Alcance de los servicios</h2>
      <p>Los servicios se limitan a las actividades que ${OF.e(c)} esté legalmente habilitada para realizar en ${OF.e(country.name)}. La referencia monetaria del país es el ${OF.e(country.currencyName)} (${OF.e(country.currency)}). Este sitio no publica tipos de cambio ni tarifas.</p>
      ${authBlock}
      <h2>Identificación pendiente</h2>
      <ul class="plain-list">
        <li>Razón social: ${OF.pending(L.legalName, "razón social")}</li>
        <li>${OF.e(OF.taxLabel(country.code))}: ${OF.pending(L.taxId, OF.taxLabel(country.code))}</li>
        <li>Domicilio: ${OF.pending(L.address, "domicilio")}</li>
      </ul>`;
  };
})();
