(function () {
  const OF = (window.OF = window.OF || {});
  const e = (value) => OF.e(value);

  function crumbs(items) {
    return `<nav class="crumbs" aria-label="Miga de pan">${items.map((item, index) => index < items.length - 1
      ? `<a href="${item.href}">${e(item.label)}</a><span aria-hidden="true"> / </span>`
      : `<span aria-current="page">${e(item.label)}</span>`).join("")}</nav>`;
  }

  function heroPage(ctx, title, lead, trail) {
    return `<header class="page-hero wrap">${crumbs([{ href: "index.html", label: "Inicio" }].concat(trail))}
      <p class="kicker">${e(ctx.company)} · ${e(ctx.country.name)}</p>
      <h1>${e(title)}</h1><p>${lead}</p></header>`;
  }

  function home(ctx) {
    const modules = [
      ["01", "servicios.html", "Conocer los servicios", "Seis líneas de orientación, con su alcance y sus límites."],
      ["02", "metodologia.html", "Ver la metodología", "Cinco pasos, desde el primer contacto hasta el seguimiento."],
      ["03", "nosotros.html", "Conocer la empresa", "Quiénes somos, a quiénes ayudamos y cómo entendemos el trabajo."],
      ["04", "contacto.html", "Solicitar información", "Un formulario claro. El mensaje no se da por enviado si no hay canal de recepción."]
    ];
    return `<section class="hero">
      <div class="hero-copy">
        <p class="kicker">${e(ctx.company)} · ${e(ctx.country.name)}</p>
        <h1>Orientación financiera para decidir con más claridad.</h1>
        <p class="lead">${e(ctx.company)} acompaña a personas, empresas, inversionistas y jubilados en ${e(ctx.country.name)} con orientación, planificación y educación financiera.</p>
        <div class="actions"><a class="btn" href="contacto.html">Solicitar información</a><a class="btn btn-line" href="servicios.html">Ver servicios</a></div>
        <p class="scope">Este sitio informa y orienta. No administra fondos, no ejecuta inversiones, no muestra saldos y no procesa transacciones. No promete rentabilidad.</p>
      </div>
      <figure class="hero-media"><img src="img/hero-oficina.jpg" width="1600" height="900" alt="Oficina en calma, con mesa de madera, lámpara y cuaderno cerrado junto a una ventana."><figcaption>Imagen ilustrativa. No representa una sede de la empresa.</figcaption></figure>
    </section>
    <section class="section wrap" aria-labelledby="accesos">
      <div class="section-head"><h2 id="accesos">¿Qué desea hacer?</h2><p>Cada módulo conduce a una sola tarea. Elija por dónde continuar.</p></div>
      <div class="module-grid">${modules.map(([n, href, title, text]) => `<a class="module" href="${href}"><span class="module-index">${n}</span><h3>${title}</h3><p>${text}</p><span class="module-go">Continuar</span></a>`).join("")}</div>
    </section>
    <section class="section section-mist"><div class="wrap split">
      <div><h2>Una empresa de criterio, no de promesas.</h2><p>${e(ctx.company)} trabaja en ${e(ctx.country.name)} para que la información financiera se entienda antes de decidir. La referencia monetaria del país es el ${e(ctx.country.currencyName)} (${e(ctx.country.currency)}). Este sitio no publica precios ni tipos de cambio.</p><p><a href="nosotros.html">Leer la presentación institucional</a></p></div>
      <figure class="frame"><img src="img/detalle-planificacion.jpg" width="1200" height="900" alt="Cuaderno cerrado, pluma y lentes sobre una mesa, junto a una tela azul."><figcaption>Imagen ilustrativa de materiales de trabajo.</figcaption></figure>
    </div></section>
    <section class="section wrap" aria-labelledby="servicios-inicio">
      <div class="section-head"><h2 id="servicios-inicio">Servicios principales</h2><p>Orientación y educación. Sin administración de fondos y sin resultados garantizados.</p></div>
      <div class="card-grid">${OF.services.slice(0, 3).map((s) => `<a class="card" href="servicios.html#${s.id}"><h3>${e(s.title)}</h3><p>${e(s.text)}</p><span class="module-go">Ver detalle</span></a>`).join("")}</div>
      <p><a class="btn btn-line" href="servicios.html">Ver todos los servicios</a></p>
    </section>
    <section class="section section-mist wrap">
      <div class="section-head"><h2>Por qué elegir ${e(ctx.company)}</h2></div>
      <div class="reason-grid">${OF.reasons.slice(0, 3).map(([t, d]) => `<article class="reason"><h3>${t}</h3><p>${d}</p></article>`).join("")}</div>
      <p><a href="por-que-elegirnos.html">Ver todos los motivos</a></p>
    </section>
    <section class="section wrap">
      <div class="section-head"><h2>Metodología</h2><p>Un recorrido visible, de cinco pasos.</p></div>
      <ol class="steps">${OF.steps.map(([t, d], i) => `<li><span class="step-num">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join("")}</ol>
    </section>
    <section class="section section-mist wrap faq">
      <div class="section-head"><h2>Preguntas frecuentes</h2></div>
      ${ctx.faqs.slice(0, 4).map((item) => `<details><summary>${e(item.q)}</summary><p>${e(item.a)}</p></details>`).join("")}
      <p><a href="preguntas-frecuentes.html">Ver todas las preguntas</a></p>
    </section>
    <section class="section wrap"><div class="panel"><h2>Solicite información</h2><p>El formulario está listo para conectarse a un canal real. Mientras no se configure, el sitio no dirá que el mensaje fue enviado.</p><a class="btn" href="contacto.html">Ir al formulario</a></div></section>`;
  }

  function about(ctx) {
    return heroPage(ctx, "Nosotros e historia", `${e(ctx.company)} ofrece orientación financiera en ${e(ctx.country.name)}. Esta página explica el trabajo institucional, sin datos históricos inventados.`, [{ href: "nosotros.html", label: "Nosotros" }]) +
      `<article class="section wrap prose">
        <figure class="frame"><img src="img/reunion-asesoria.jpg" width="1200" height="900" alt="Dos personas de espaldas revisan documentos durante una reunión en una mesa de madera."><figcaption>Imagen ilustrativa. No identifica a clientes ni al equipo de la empresa.</figcaption></figure>
        <h2>Quiénes somos</h2>
        <p>${e(ctx.company)} es una empresa dedicada a la orientación, la asesoría, la planificación y la educación financiera. Opera en ${e(ctx.country.name)}. Su función publicada es ayudar a comprender opciones y a ordenar decisiones. No se presenta, en este sitio, como banco ni como intermediario de valores.</p>
        <h2>Qué hacemos</h2>
        <p>Escuchamos la necesidad, ordenamos la información que la persona o la empresa aporta y explicamos alternativas dentro del alcance del servicio. El detalle de cada línea está en <a href="servicios.html">Servicios</a>.</p>
        <h2>A quiénes ayudamos</h2>
        <p>A personas, empresas, inversionistas y jubilados o pensionados que buscan criterio para decidir en ${e(ctx.country.name)}. No se publican nombres de clientes porque ninguno ha sido confirmado para este sitio.</p>
        <h2>Filosofía de trabajo</h2>
        <p>La claridad vale más que la promesa. Un objetivo se formula con la información disponible, se explican los límites y la decisión queda en quien la va a vivir. El método está descrito en <a href="metodologia.html">Metodología</a>.</p>
        <h2>Compromiso con los clientes</h2>
        <p>Informar el alcance antes de avanzar, tratar los datos conforme a la <a href="politica-de-privacidad.html">Política de Privacidad</a> y no atribuir resultados que no existan. Las condiciones comerciales no publicadas no deben darse por supuestas.</p>
        <h2>Cómo entendemos la planificación financiera</h2>
        <p>Planificar es ordenar metas, plazos y restricciones. No es anticipar una ganancia. Cuando en los materiales se hable de dinero, la referencia del país es el ${e(ctx.country.currencyName)} (${e(ctx.country.currency)}), sin que ello fije un precio del servicio.</p>
        <h2 id="historia" class="anchor">Historia de la empresa</h2>
        ${OF.paragraphs(ctx.history)}
        <p><a class="edit-link" href="configuracion.html#historia">Editar este contenido</a></p>
      </article>`;
  }

  function mission(ctx) {
    return heroPage(ctx, "Misión, visión y valores", "Principios de trabajo de la empresa. Puede ajustarlos después desde la configuración.", [{ href: "mision.html", label: "Misión, visión y valores" }]) +
      `<article class="section wrap prose">
        <h2 id="mision" class="anchor">Misión</h2>
        ${OF.paragraphs(ctx.mission)}
        <p><a class="edit-link" href="configuracion.html#mision">Editar la misión</a></p>
        <h2 id="vision" class="anchor">Visión</h2>
        ${OF.paragraphs(ctx.vision)}
        <p><a class="edit-link" href="configuracion.html#vision">Editar la visión</a></p>
        <h2>Valores corporativos</h2>
        <div class="value-grid">${OF.values.map(([t, d]) => `<article class="value"><h3>${t}</h3><p>${d}</p></article>`).join("")}</div>
      </article>`;
  }

  function services(ctx) {
    return heroPage(ctx, "Servicios financieros", `Orientación, planificación y educación en ${e(ctx.country.name)}. Cada servicio indica a quién se dirige y qué no debe inferirse de esta página.`, [{ href: "servicios.html", label: "Servicios" }]) +
      `<section class="wrap"><p class="nota-legal">La información no garantiza resultados ni atribuye a ${e(ctx.company)} la administración de fondos, la ejecución de inversiones o la comercialización de productos financieros.</p>
      ${OF.services.map((s) => `<article class="service" id="${s.id}">
        <p class="module-index">${s.id === "personal" ? "01" : s.id === "planificacion" ? "02" : s.id === "inversiones" ? "03" : s.id === "empresas" ? "04" : s.id === "jubilados" ? "05" : "06"}</p>
        <div><h2>${e(s.title)}</h2><p>${e(s.text)}</p><h3>Beneficios</h3><ul>${s.benefits.map((b) => `<li>${e(b)}</li>`).join("")}</ul><h3>A quién está dirigido</h3><p>${e(s.audience)} El ámbito de operación publicado es ${e(ctx.country.name)}.</p><a class="btn" href="contacto.html?servicio=${s.id}">Solicitar información</a></div>
      </article>`).join("")}
      <p><a href="aviso-legal.html">Leer el aviso legal financiero</a></p></section>`;
  }

  function method() {
    return `<header class="page-hero wrap"><nav class="crumbs" aria-label="Miga de pan"><a href="index.html">Inicio</a><span aria-hidden="true"> / </span><span aria-current="page">Metodología</span></nav><h1>Metodología de trabajo</h1><p>Cinco pasos para que el recorrido sea comprensible antes de empezar.</p></header>
      <section class="section wrap"><ol class="steps">${OF.steps.map(([t, d], i) => `<li><span class="step-num">${i + 1}</span><div><h3>${e(t)}</h3><p>${e(d)}</p></div></li>`).join("")}</ol>
      <p><a class="btn" href="contacto.html">Iniciar el primer contacto</a></p></section>`;
  }

  function why(ctx) {
    return heroPage(ctx, "¿Por qué elegirnos?", "Argumentos de trabajo. No hay cifras, testimonios ni premios inventados.", [{ href: "por-que-elegirnos.html", label: "Por qué elegirnos" }]) +
      `<section class="section wrap"><div class="split"><figure class="frame"><img src="img/ciudad-manana.jpg" width="1600" height="900" alt="Avenida en calma al amanecer, con edificios de piedra y árboles."><figcaption>Imagen ilustrativa de un entorno urbano. No identifica una dirección.</figcaption></figure>
      <div class="reason-grid" style="grid-template-columns:1fr">${OF.reasons.map(([t, d]) => `<article class="reason"><h2>${t}</h2><p>${d}</p></article>`).join("")}</div></div></section>`;
  }

  function faq(ctx) {
    return heroPage(ctx, "Preguntas frecuentes", "Respuestas editables. No afirman precios, coberturas ni autorizaciones que no consten.", [{ href: "preguntas-frecuentes.html", label: "Preguntas frecuentes" }]) +
      `<section class="section wrap faq">${ctx.faqs.map((item) => `<details><summary>${e(item.q)}</summary><p>${e(item.a)}</p></details>`).join("")}<p><a class="edit-link" href="configuracion.html#preguntas">Editar las respuestas</a></p></section>`;
  }

  function contact(ctx) {
    const options = OF.services.map((s) => `<option value="${s.id}">${e(s.title)}</option>`).join("");
    return heroPage(ctx, "Contacto", "Escriba sus datos. Los campos obligatorios se comprueban antes de continuar. El envío solo se confirma si hay un canal de recepción configurado.", [{ href: "contacto.html", label: "Contacto" }]) +
      `<section class="section wrap layout">
        <form id="contact-form" novalidate>
          <div id="form-status" role="alert"></div>
          <div class="field"><label for="c-nombre">Nombre completo</label><input id="c-nombre" name="nombre" autocomplete="name" required><p class="field-error" id="err-nombre" hidden></p></div>
          <div class="field"><label for="c-correo">Correo electrónico</label><input id="c-correo" name="correo" type="email" autocomplete="email" required><p class="field-error" id="err-correo" hidden></p></div>
          <div class="field"><label for="c-telefono">Número de teléfono (opcional)</label><input id="c-telefono" name="telefono" type="tel" autocomplete="tel"><p class="field-error" id="err-telefono" hidden></p></div>
          <div class="field"><label for="c-servicio">Tipo de servicio que le interesa</label><select id="c-servicio" required><option value="">Seleccione un servicio</option>${options}</select><p class="field-error" id="err-servicio" hidden></p></div>
          <div class="field"><label for="c-pais-input">País</label><div id="c-pais"></div><p class="field-error" id="err-pais" hidden></p></div>
          <div class="field"><label for="c-mensaje">Mensaje</label><textarea id="c-mensaje" required maxlength="4000"></textarea><p class="field-error" id="err-mensaje" hidden></p></div>
          <div class="hp" aria-hidden="true"><label for="c-web">Sitio web</label><input id="c-web" tabindex="-1" autocomplete="off"></div>
          <label class="check"><input id="c-privacidad" type="checkbox"><span>He leído y acepto la <a href="politica-de-privacidad.html">Política de Privacidad</a> y los <a href="terminos-y-condiciones.html">Términos y Condiciones</a>.</span></label>
          <p class="field-error" id="err-privacidad" hidden></p>
          <label class="check"><input id="c-comercial" type="checkbox"><span>Acepto recibir comunicaciones comerciales y novedades de la empresa.</span></label>
          <button class="btn" type="submit">Enviar solicitud</button>
        </form>
        <aside class="panel"><h2>Antes de enviar</h2><p>No incluya claves, números de cuenta ni documentos de identidad.</p><p>${ctx.endpoint ? "Hay un canal HTTPS configurado. El mensaje se dará por enviado solo si ese canal confirma la recepción." : "Todavía no hay un canal de recepción. Puede indicarse en la configuración. Hasta entonces, este formulario no transmite el mensaje."}</p><p><a href="configuracion.html#canal">Configurar el canal de recepción</a></p></aside>
      </section>`;
  }

  function legalPage(ctx, kind) {
    const map = {
      privacidad: ["Política de Privacidad", "politica-de-privacidad.html", OF.privacyHtml],
      terminos: ["Términos y Condiciones", "terminos-y-condiciones.html", OF.termsHtml],
      aviso: ["Aviso legal financiero", "aviso-legal.html", OF.noticeHtml]
    };
    const [title, href, builder] = map[kind];
    return heroPage(ctx, title, "Documento independiente. Los datos no confirmados se muestran como pendientes de completar.", [{ href, label: title }]) +
      `<article class="section wrap prose">${builder(ctx)}<p><a class="edit-link" href="configuracion.html#legales">Completar datos legales</a></p></article>`;
  }

  function settings(ctx) {
    const faqs = ctx.faqs.map((item) => `<div class="field"><label for="faq-q-${item.id}">Pregunta</label><input id="faq-q-${item.id}" data-faq="${item.id}" data-part="q" value="${e(item.q)}"></div><div class="field"><label for="faq-a-${item.id}">Respuesta</label><textarea id="faq-a-${item.id}" data-faq="${item.id}" data-part="a">${e(item.a)}</textarea></div>`).join("");
    return `<header class="page-hero wrap"><nav class="crumbs" aria-label="Miga de pan"><a href="index.html">Inicio</a><span aria-hidden="true"> / </span><span aria-current="page">Configuración</span></nav><h1>Configuración del sitio</h1><p>Esta pantalla no es una banca en línea. No pide claves ni muestra saldos. Los cambios se guardan en este navegador.</p></header>
      <form id="settings-form" class="section wrap" novalidate>
        <div id="settings-status" role="status"></div>
        <section class="config-block" id="empresa"><h2>Nombre y país</h2>
          <div class="two"><div class="field"><label for="s-nombre">Nombre de la empresa</label><input id="s-nombre" value="${e(ctx.company)}" required></div><div class="field"><label for="s-pais-input">País donde opera la empresa</label><div id="s-pais"></div></div></div>
        </section>
        <section class="config-block" id="historia"><h2>Historia</h2><div class="field"><label for="s-historia">Texto institucional</label><textarea id="s-historia">${e(ctx.history)}</textarea></div><button class="btn btn-line" type="button" data-reset="history">Restablecer texto institucional</button></section>
        <section class="config-block" id="mision"><h2>Misión</h2><div class="field"><label for="s-mision">Texto</label><textarea id="s-mision">${e(ctx.mission)}</textarea></div><button class="btn btn-line" type="button" data-reset="mission">Restablecer texto institucional</button></section>
        <section class="config-block" id="vision"><h2>Visión</h2><div class="field"><label for="s-vision">Texto</label><textarea id="s-vision">${e(ctx.vision)}</textarea></div><button class="btn btn-line" type="button" data-reset="vision">Restablecer texto institucional</button></section>
        <section class="config-block" id="preguntas"><h2>Preguntas frecuentes</h2>${faqs}</section>
        <section class="config-block" id="legales"><h2>Datos legales pendientes</h2><p class="hint">Déjelos vacíos si aún no están confirmados. El sitio no inventará estos datos.</p>
          <div class="field"><label for="s-razon">Razón social</label><input id="s-razon" value="${e(ctx.legal.legalName)}"></div>
          <div class="field"><label for="s-tax">${e(OF.taxLabel(ctx.country.code))}</label><input id="s-tax" value="${e(ctx.legal.taxId)}"></div>
          <div class="field"><label for="s-domicilio">Domicilio</label><input id="s-domicilio" value="${e(ctx.legal.address)}"></div>
          <div class="field"><label for="s-rep">Representante legal</label><input id="s-rep" value="${e(ctx.legal.representative)}"></div>
          <div class="field"><label for="s-privmail">Correo de privacidad</label><input id="s-privmail" type="email" value="${e(ctx.legal.privacyEmail)}"></div>
          <div class="field"><label for="s-legalmail">Correo para asuntos legales</label><input id="s-legalmail" type="email" value="${e(ctx.legal.legalEmail)}"></div>
          <div class="field"><label for="s-auth">Autorización o registro confirmado</label><textarea id="s-auth">${e(ctx.legal.authorization)}</textarea><p class="hint">Solo escriba una autorización si existe documentación que la respalde.</p></div>
        </section>
        <section class="config-block" id="canal"><h2>Canal de recepción de mensajes</h2><div class="field"><label for="s-endpoint">Dirección HTTPS del correo empresarial, CRM o backend</label><input id="s-endpoint" value="${e(ctx.endpoint)}" placeholder="https://" inputmode="url"><p class="hint">Si queda vacío, el formulario de contacto no enviará mensajes y lo indicará con claridad. El servidor debe aceptar HTTPS y la respuesta del navegador.</p></div></section>
        <button class="btn" type="submit">Guardar cambios</button>
      </form>`;
  }

  function missing() {
    return `<header class="page-hero wrap"><h1>No encontramos esta página</h1><p>El enlace no corresponde a una sección del sitio.</p><p><a class="btn" href="index.html">Volver al inicio</a></p><ul class="plain-list"><li><a href="servicios.html">Servicios</a></li><li><a href="contacto.html">Contacto</a></li><li><a href="preguntas-frecuentes.html">Preguntas frecuentes</a></li></ul></header>`;
  }

  const pages = { inicio: home, nosotros: about, mision: mission, servicios: services, metodologia: method, porque: why, faq, contacto: contact, privacidad: (ctx) => legalPage(ctx, "privacidad"), terminos: (ctx) => legalPage(ctx, "terminos"), aviso: (ctx) => legalPage(ctx, "aviso"), configuracion: settings, error: missing };
  OF.renderPage = (id, ctx) => (pages[id] || missing)(ctx);
})();
